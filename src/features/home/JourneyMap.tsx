import { LEVEL_PLANS, type LevelPlan } from '@/content/curriculum';
import type { Level } from '@/content/types';

const WIDTH = 210;
const HEIGHT = 330;
const place = ({ lat, lon }: LevelPlan) => ({ x: 24 + (lon - 105.1) * 30, y: 20 + (21.03 - lat) * 24.5 });

/** Smooth line through real coordinates, which draws the S shape of the country. */
function route(points: readonly { x: number; y: number }[]): string {
  return points.reduce((path, point, i) => {
    const before = points[i - 1];
    if (!before) return `M${point.x} ${point.y}`;
    const a = points[i - 2] ?? before;
    const b = points[i + 1] ?? point;
    const c1 = { x: before.x + (point.x - a.x) / 6, y: before.y + (point.y - a.y) / 6 };
    const c2 = { x: point.x - (b.x - before.x) / 6, y: point.y - (b.y - before.y) / 6 };
    return `${path}C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${point.x} ${point.y}`;
  }, '');
}

export function JourneyMap({ current }: { current: Level }) {
  const points = LEVEL_PLANS.map(place);
  const here = LEVEL_PLANS.find((plan) => plan.level === current);
  return (
    <svg viewBox={`-60 0 ${WIDTH + 60} ${HEIGHT}`} role="img" aria-label={`Your route from Hà Nội to Cà Mau. You are at ${here?.stop}, level ${current}.`} className="mx-auto h-80">
      <path d={route(points)} fill="none" className="stroke-leaf" strokeWidth={3} strokeLinecap="round" strokeDasharray="1 8" />
      {LEVEL_PLANS.map((plan, i) => {
        const { x, y } = points[i] ?? { x: 0, y: 0 };
        const active = plan.level === current;
        // Huế and Hội An are close together, so their labels sit on opposite sides.
        const left = plan.level === 'A2';
        return (
          <g key={plan.level}>
            <circle cx={x} cy={y} r={active ? 8 : 5} strokeWidth={3} className={active ? 'fill-lacquer stroke-paper' : 'fill-paper stroke-control'} />
            <text x={x + (left ? -14 : 14)} y={y + 4} textAnchor={left ? 'end' : 'start'} className={`text-[12px] ${active ? 'fill-ink font-bold' : 'fill-muted'}`}>
              {plan.stop} <tspan className="font-semibold">{plan.level}</tspan>
            </text>
          </g>
        );
      })}
    </svg>
  );
}
