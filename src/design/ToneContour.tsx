import type { Contour } from '@/content/tones';

const WIDTH = 120;
const HEIGHT = 72;
const PAD = 8;

type Point = readonly [number, number];

function place([time, pitch]: Point, length: number): Point {
  return [PAD + time * (WIDTH - PAD * 2) * length, HEIGHT - PAD - ((pitch - 1) / 4) * (HEIGHT - PAD * 2)];
}

/** Smooth line through the points, one path per unbroken stretch of voice. */
export function contourPaths(contour: Contour): string[] {
  const { points, breakAt } = contour;
  const scale = Math.min(contour.length, 1);
  const groups =
    breakAt === undefined ? [points] : [points.filter(([t]) => t < breakAt), points.filter(([t]) => t > breakAt)];
  return groups.map((group) => {
    const placed = group.map((p) => place(p, scale));
    return placed.reduce((path, [x, y], i) => {
      const before = placed[i - 1];
      if (!before) return `M${x.toFixed(1)} ${y.toFixed(1)}`;
      const middle = ((before[0] + x) / 2).toFixed(1);
      return `${path}C${middle} ${before[1].toFixed(1)} ${middle} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }, '');
  });
}

interface Props {
  contour: Contour;
  /** Change this to redraw the line, for example when sound plays. */
  playKey?: number;
  guides?: boolean;
  className?: string;
}

/** Decorative: always place it beside text that describes the tone. */
export function ToneContour({ contour, playKey = 0, guides = false, className = '' }: Props) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={className} aria-hidden="true">
      {guides &&
        [1, 3, 5].map((pitch) => {
          const [, y] = place([0, pitch], 1);
          return <line key={pitch} x1={PAD} x2={WIDTH - PAD} y1={y} y2={y} className="stroke-line" strokeDasharray="2 4" />;
        })}
      {contourPaths(contour).map((d, i) => (
        <path
          key={`${playKey}-${i}`}
          d={d}
          pathLength={1}
          className={playKey > 0 ? 'draw' : undefined}
          fill="none"
          stroke="currentColor"
          strokeWidth={5}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
