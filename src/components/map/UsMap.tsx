import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import type { MapCode } from '@/data/types';
import type { UiTexts } from '@/i18n/types';
import { CALLOUTS, GEO, HOME, labelPoint, MAP_CODES, shapeRef, sizeOf, type ViewBox } from '@/lib/geo';
import { usePanZoom } from './usePanZoom';

interface Props {
  t: UiTexts['map'];
  fill: (code: MapCode) => string;
  /** Which postal codes to print on the map. */
  labels?: 'all' | ReadonlySet<MapCode>;
  selected?: MapCode | undefined;
  /** Flashes a state, e.g. to reveal an answer. */
  blink?: MapCode | undefined;
  view?: ViewBox;
  tooltip?: (code: MapCode) => string;
  onPick?: (code: MapCode) => void;
  /** Extra drawing on top; gets the number of map units per CSS pixel. */
  overlay?: (units: number) => ReactNode;
}

/** Small states get an invisible wide outline, so a finger can hit them. */
const SMALL = MAP_CODES.filter((code) => {
  const [w, h] = sizeOf(code);
  return w < 60 && h < 110;
});

const codeAt = (event: { target: EventTarget }) =>
  (event.target as Element).closest<SVGElement>('[data-code]')?.dataset['code'] as MapCode | undefined;

export function UsMap({
  t,
  fill,
  labels = 'all',
  selected,
  blink,
  view: target = HOME,
  tooltip,
  onPick,
  overlay,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(820);
  const { view, zoomBy, moveTo, consumeDrag } = usePanZoom(svg, target);
  const units = view[2] / width;
  const zoomed = view[2] < HOME[2] - 1;

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => entry && setWidth(entry.contentRect.width || 820));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const onClick = (event: MouseEvent) => {
    if (consumeDrag()) return;
    const code = codeAt(event);
    if (code) onPick?.(code);
  };

  const onHover = (event: PointerEvent) => {
    const element = tip.current;
    const rect = host.current?.getBoundingClientRect();
    if (!element || !rect || !tooltip) return;
    const code = event.pointerType === 'mouse' ? codeAt(event) : undefined;
    element.hidden = !code;
    if (!code) return;
    element.textContent = tooltip(code);
    element.style.left = `${Math.min(rect.width - 60, Math.max(60, event.clientX - rect.left))}px`;
    element.style.top = `${event.clientY - rect.top}px`;
  };

  // The selected state is drawn last, so its outline is not covered by its neighbours.
  const order = selected ? [...MAP_CODES.filter((c) => c !== selected), selected] : MAP_CODES;

  return (
    <div className="map" ref={host}>
      <svg
        ref={svg}
        className={zoomed ? 'us is-zoomed' : 'us'}
        viewBox={view.map((n) => n.toFixed(1)).join(' ')}
        role="img"
        aria-label={t.label}
        onClick={onClick}
        onPointerMove={onHover}
        onPointerLeave={() => tip.current && (tip.current.hidden = true)}
      >
        <g className="hit" strokeWidth={18 * units}>
          {SMALL.map((code) => (
            <use key={code} href={shapeRef(code)} data-code={code} />
          ))}
        </g>
        <g>
          {order.map((code) => (
            <use
              key={code}
              href={shapeRef(code)}
              data-code={code}
              className={`state${code === selected ? ' is-selected' : ''}${code === blink ? ' is-blinking' : ''}`}
              style={{ fill: fill(code) }}
            />
          ))}
        </g>
        <g className="labels">
          {MAP_CODES.filter((code) => labels === 'all' || labels.has(code)).map((code) => (
            <Label key={code} code={code} units={units} fill={fill(code)} />
          ))}
        </g>
        {overlay?.(units)}
      </svg>
      <div className="zoom">
        <button type="button" aria-label={t.zoomIn} onClick={() => zoomBy(0.6)}>
          +
        </button>
        <button type="button" aria-label={t.zoomOut} onClick={() => zoomBy(1.67)}>
          −
        </button>
        {zoomed && (
          <button type="button" aria-label={t.reset} onClick={() => moveTo(HOME)}>
            ⤢
          </button>
        )}
      </div>
      {tooltip && <div className="tip" ref={tip} hidden />}
    </div>
  );
}

function Label({ code, units, fill }: { code: MapCode; units: number; fill: string }) {
  const [w, h] = sizeOf(code).map((n) => n / units) as [number, number];
  const size = Math.min(25, 12.5 * units);
  const callout = CALLOUTS[code];
  const cramped =
    w < 38 || h < 20 || code === 'DC' || (code === 'MD' && w < 110) || (code === 'HI' && w < 260);

  if (callout && cramped) {
    const [x, y] = callout;
    const above = y < 100 || code === 'HI';
    const [cx, cy] = GEO[code].center;
    const lineY = code === 'HI' ? y - size * 0.5 : above ? y + size * 0.5 : y;
    return (
      <g className="callout" data-code={code}>
        <line x1={cx} y1={cy} x2={above ? x : x - size * 0.9} y2={lineY} />
        <rect
          x={x - size}
          y={y - size * 0.62}
          width={size * 2}
          height={size * 1.12}
          rx={size * 0.25}
          style={{ fill }}
        />
        <text x={x} y={y + size * 0.06} fontSize={size * 0.95}>
          {code}
        </text>
      </g>
    );
  }
  if (w <= 19) return null;
  const [x, y] = labelPoint(code);
  return (
    <text x={x} y={y} fontSize={size} style={fill === 'transparent' ? { fill: '#fff' } : undefined}>
      {code}
    </text>
  );
}
