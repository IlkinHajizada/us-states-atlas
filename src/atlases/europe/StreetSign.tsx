import type { PlaceCode } from '../types';
import { STREET_SIGNS } from './streetSigns';

interface Props {
  code: PlaceCode;
  /** About the height of a two-line sign; signs are wider than that. */
  size: number;
  alt: string;
}

const WIDTH = 200;
const SHAPE = 1.5;

/** A street name sign, drawn to fit its text: the local word for "street" gives the country away. */
export function StreetSign({ code, size, alt }: Props) {
  const { lines, background, ink, border } = STREET_SIGNS[code as keyof typeof STREET_SIGNS];
  const longest = Math.max(...lines.map((line) => line?.length ?? 0));
  const font = Math.min(34, (WIDTH - 24) / (longest * 0.6));
  const height = lines.filter(Boolean).length * font * 1.25 + 26;
  return (
    <svg
      className="marker"
      viewBox={`0 0 ${WIDTH} ${height}`}
      width={size * SHAPE}
      height={(size * SHAPE * height) / WIDTH}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <rect width={WIDTH} height={height} rx="10" fill={background} />
      <rect
        x="5"
        y="5"
        width={WIDTH - 10}
        height={height - 10}
        rx="6"
        fill="none"
        stroke={border}
        strokeWidth="3"
      />
      {lines.map(
        (line, i) =>
          line && (
            <text
              key={line}
              x={WIDTH / 2}
              y={13 + font * 1.25 * (i + 0.78)}
              fill={ink}
              fontSize={font}
              fontWeight="700"
              textAnchor="middle"
              textLength={line.length * font * 0.6 > WIDTH - 26 ? WIDTH - 26 : undefined}
              lengthAdjust="spacingAndGlyphs"
            >
              {line}
            </text>
          ),
      )}
    </svg>
  );
}
