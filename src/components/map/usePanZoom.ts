import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import type { Point, ViewBox } from '@/atlases/types';
import { clampView, zoomView } from '@/lib/geo';

/** Trackpad pinch in Safari. Other browsers send it as a wheel event with Ctrl. */
type GestureEvent = Event & { scale: number; clientX: number; clientY: number };

const DRAG_THRESHOLD = 7;
const DURATION = 380;

const sameView = (a: ViewBox, b: ViewBox) => a.every((n, i) => Math.abs(n - (b[i] as number)) < 0.05);

/**
 * Pan, pinch and zoom for the map. While the view moves, the SVG's viewBox is set directly;
 * React state (and so the labels) catches up once the movement ends.
 */
export function usePanZoom(svgRef: RefObject<SVGSVGElement | null>, home: ViewBox, target: ViewBox) {
  const [view, setView] = useState<ViewBox>(target);
  const live = useRef<ViewBox>(target);
  const frame = useRef(0);
  const dragged = useRef(false);

  const draw = useCallback(
    (next: ViewBox) => {
      live.current = next;
      svgRef.current?.setAttribute('viewBox', next.map((n) => n.toFixed(1)).join(' '));
    },
    [svgRef],
  );

  const settle = useCallback(() => {
    svgRef.current?.classList.remove('is-moving');
    setView(live.current);
  }, [svgRef]);

  const moveTo = useCallback(
    (next: ViewBox) => {
      cancelAnimationFrame(frame.current);
      const to = clampView(home, next);
      const from = live.current;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden;
      if (still || sameView(from, to)) {
        draw(to);
        settle();
        return;
      }
      svgRef.current?.classList.add('is-moving');
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, Math.max(0, (now - start) / DURATION));
        const eased = 1 - (1 - k) ** 3;
        draw(from.map((n, i) => n + ((to[i] as number) - n) * eased) as unknown as ViewBox);
        if (k < 1) frame.current = requestAnimationFrame(step);
        else settle();
      };
      frame.current = requestAnimationFrame(step);
    },
    [draw, home, settle, svgRef],
  );

  // Follow the view the page asks for.
  const key = target.join();
  useEffect(() => {
    moveTo(key.split(',').map(Number) as unknown as ViewBox);
    return () => cancelAnimationFrame(frame.current);
  }, [key, moveTo]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const pointers = new Map<number, Point>();
    let moved = 0;
    let gap = 0;
    const unitsPerPixel = () => live.current[2] / svg.clientWidth;
    const toMap = (x: number, y: number): Point => {
      const rect = svg.getBoundingClientRect();
      const units = unitsPerPixel();
      return [live.current[0] + (x - rect.left) * units, live.current[1] + (y - rect.top) * units];
    };

    const onDown = (e: PointerEvent) => {
      if (!pointers.size) {
        moved = 0;
        dragged.current = false;
      }
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      gap = 0;
    };
    const onMove = (e: PointerEvent) => {
      const last = pointers.get(e.pointerId);
      if (!last) return;
      const here: Point = [e.clientX, e.clientY];
      if (pointers.size === 2) {
        pointers.set(e.pointerId, here);
        const [a, b] = [...pointers.values()] as [Point, Point];
        const distance = Math.hypot(a[0] - b[0], a[1] - b[1]);
        dragged.current = true;
        if (!gap) gap = distance;
        else if (Math.abs(distance - gap) > 3) {
          draw(zoomView(home, live.current, gap / distance, toMap((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)));
          gap = distance;
        }
        return;
      }
      if (live.current[2] >= home[2] - 1) return; // the whole map is visible, let the page scroll
      const dx = e.clientX - last[0];
      const dy = e.clientY - last[1];
      if (!dragged.current) {
        moved = Math.max(moved, Math.hypot(dx, dy));
        if (moved < DRAG_THRESHOLD) return;
        dragged.current = true;
        svg.setPointerCapture(e.pointerId);
      }
      pointers.set(e.pointerId, here);
      const units = unitsPerPixel();
      const [x, y, w, h] = live.current;
      draw(clampView(home, [x - dx * units, y - dy * units, w, h]));
    };
    const onUp = (e: PointerEvent) => {
      if (pointers.delete(e.pointerId) && dragged.current) settle();
    };
    const onLeave = (e: PointerEvent) => {
      if (!dragged.current) pointers.delete(e.pointerId);
    };
    // Trackpad pinch and Ctrl/⌘ + wheel. A plain wheel keeps scrolling the page.
    let wheelTimer = 0;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      draw(zoomView(home, live.current, e.deltaY > 0 ? 1.12 : 0.89, toMap(e.clientX, e.clientY)));
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(settle, 120);
    };

    let scale = 1;
    const onGesture = (event: Event) => {
      if (pointers.size) return; // two fingers on a touch screen, handled above
      const e = event as GestureEvent;
      e.preventDefault();
      if (e.type === 'gesturechange')
        draw(zoomView(home, live.current, scale / e.scale, toMap(e.clientX, e.clientY)));
      scale = e.scale;
      if (e.type === 'gestureend') settle();
    };
    const GESTURES = ['gesturestart', 'gesturechange', 'gestureend'];

    for (const type of GESTURES) svg.addEventListener(type, onGesture, { passive: false });
    svg.addEventListener('pointerdown', onDown);
    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerup', onUp);
    svg.addEventListener('pointercancel', onUp);
    svg.addEventListener('pointerleave', onLeave);
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.clearTimeout(wheelTimer);
      for (const type of GESTURES) svg.removeEventListener(type, onGesture);
      svg.removeEventListener('pointerdown', onDown);
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerup', onUp);
      svg.removeEventListener('pointercancel', onUp);
      svg.removeEventListener('pointerleave', onLeave);
      svg.removeEventListener('wheel', onWheel);
    };
  }, [draw, home, settle, svgRef]);

  const zoomBy = useCallback(
    (factor: number) => moveTo(zoomView(home, live.current, factor)),
    [home, moveTo],
  );
  /** True right after a drag, so the click that ends it is not taken for a tap. */
  const consumeDrag = useCallback(() => {
    const was = dragged.current;
    dragged.current = false;
    return was;
  }, []);

  return { view, zoomBy, moveTo, consumeDrag };
}
