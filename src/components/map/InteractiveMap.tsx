import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import type { AtlasMap, MapCode } from '@/atlases/types';
import type { Content } from '@/i18n/types';
import { labelPoint, shapeRef, sizeOf, type ViewBox } from '@/lib/geo';
import { mapName } from '@/lib/names';
import { usePanZoom } from './usePanZoom';

interface Props {
  content: Content;
  fill: (code: MapCode) => string;
  /** Which codes to print on the map. */
  labels?: 'all' | ReadonlySet<MapCode>;
  selected?: MapCode | undefined;
  /** Flashes a place, e.g. to reveal an answer. */
  blink?: MapCode | undefined;
  view?: ViewBox;
  /** Shows names on hover. Not in games, where they would be the answer. */
  names?: boolean;
  onPick?: (code: MapCode) => void;
  /** Extra drawing on top; gets the number of map units per CSS pixel. */
  overlay?: (units: number) => ReactNode;
}

/** Pixels on the screen; a wider place needs no dot. */
const DOT_BELOW = 9;
const DOT_RADIUS = 4.5;
const FINGER_RADIUS = 13;

/** Small places get an invisible wide outline, so a finger can hit them. */
const isSmall = (map: AtlasMap) => (code: MapCode) => {
  const [w, h] = sizeOf(map, code);
  return w < 60 && h < 110;
};

const codeAt = (event: { target: EventTarget }) =>
  (event.target as Element).closest<SVGElement>('[data-code]')?.dataset['code'] as MapCode | undefined;

export function InteractiveMap({
  content,
  fill,
  labels = 'all',
  selected,
  blink,
  view: target,
  names = false,
  onPick,
  overlay,
}: Props) {
  const { map } = content.atlas;
  const t = content.ui.map;
  const host = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(820);
  const { view, zoomBy, moveTo, consumeDrag } = usePanZoom(svg, map.home, target ?? map.home);
  const units = view[2] / width;
  const zoomed = view[2] < map.home[2] - 1;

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
    if (!element || !rect || !names) return;
    const code = event.pointerType === 'mouse' ? codeAt(event) : undefined;
    element.hidden = !code;
    if (!code) return;
    element.textContent = mapName(content, code);
    element.style.left = `${Math.min(rect.width - 60, Math.max(60, event.clientX - rect.left))}px`;
    element.style.top = `${event.clientY - rect.top}px`;
  };

  // The selected place is drawn last, so its outline is not covered by its neighbours.
  const order = selected ? [...map.codes.filter((c) => c !== selected), selected] : map.codes;
  const dots = map.dots.filter((code) => Math.max(...sizeOf(map, code)) / units < DOT_BELOW);

  return (
    <div className="map" ref={host}>
      <svg
        ref={svg}
        className={zoomed ? 'atlas-map is-zoomed' : 'atlas-map'}
        viewBox={view.map((n) => n.toFixed(1)).join(' ')}
        role="img"
        aria-label={content.ui.map.label}
        onClick={onClick}
        onPointerMove={onHover}
        onPointerLeave={() => tip.current && (tip.current.hidden = true)}
      >
        <use href={`${map.sprite}#land`} className="other-land" />
        <g className="hit" strokeWidth={18 * units}>
          {map.codes.filter(isSmall(map)).map((code) => (
            <use key={code} href={shapeRef(map, code)} data-code={code} />
          ))}
        </g>
        <g>
          {order.map((code) => (
            <use
              key={code}
              href={shapeRef(map, code)}
              data-code={code}
              className={`place${code === selected ? ' is-selected' : ''}${code === blink ? ' is-blinking' : ''}`}
              style={{ fill: fill(code) }}
            />
          ))}
        </g>
        {dots.map((code) => {
          const [cx, cy] = map.shapes[code].center;
          return (
            <g key={code} className="dot" data-code={code}>
              <circle cx={cx} cy={cy} r={FINGER_RADIUS * units} fill="transparent" />
              <circle
                cx={cx}
                cy={cy}
                r={DOT_RADIUS * units}
                className={code === blink ? 'is-blinking' : undefined}
                style={{ fill: fill(code) }}
              />
            </g>
          );
        })}
        <g className="labels">
          {map.codes
            .filter((code) => labels === 'all' || labels.has(code))
            .map((code) => (
              <Label key={code} map={map} code={code} units={units} fill={fill(code)} />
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
          <button type="button" aria-label={t.reset} onClick={() => moveTo(map.home)}>
            ⤢
          </button>
        )}
      </div>
      {names && <div className="tip" ref={tip} hidden />}
    </div>
  );
}

interface LabelProps {
  map: AtlasMap;
  code: MapCode;
  units: number;
  fill: string;
}

function Label({ map, code, units, fill }: LabelProps) {
  const [w, h] = sizeOf(map, code).map((n) => n / units) as [number, number];
  const size = Math.min(25, 12.5 * units);
  const callout = map.callouts[code];

  if (callout && (w < (callout.below ?? 38) || h < 20)) {
    const [x, y] = callout.at;
    const [cx, cy] = map.shapes[code].center;
    return (
      <g className="callout" data-code={code}>
        <line x1={cx} y1={cy} x2={x} y2={y} />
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
  const [x, y] = labelPoint(map, code);
  return (
    <text x={x} y={y} fontSize={size} style={fill === 'transparent' ? { fill: '#fff' } : undefined}>
      {code}
    </text>
  );
}
