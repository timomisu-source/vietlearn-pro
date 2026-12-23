/** Lit from inside: pale at the heart, the colour of the silk at the edge. */
const SILK = {
  red: ['#ffdf9e', '#f08a4b', '#c22f2b'],
  gold: ['#fff0b8', '#f7c95a', '#d08a1d'],
  jade: ['#efffd0', '#a5d99a', '#2f8a6b'],
  lotus: ['#ffe6d9', '#f3a9b9', '#b0436a'],
  blue: ['#eafcf0', '#9fd0d8', '#2f6f95'],
  orange: ['#ffedb5', '#fbb255', '#d9611e'],
} as const;
export type LanternColor = keyof typeof SILK;

const SHAPES = [
  { body: 'M50 18C88 18 98 44 98 62S88 106 50 106S2 80 2 62S12 18 50 18Z', ribs: [16, 32] },
  { body: 'M50 18C72 18 96 34 98 50C98 74 70 100 50 106C30 100 2 74 2 50C4 34 28 18 50 18Z', ribs: [18, 34] },
  { body: 'M50 18C70 22 84 34 90 50C100 66 98 100 50 106C2 100 0 66 10 50C16 34 30 22 50 18Z', ribs: [16, 32] },
] as const;

/** A Hội An silk lantern on its cord. */
export function LanternShape({ color, shape = 0, className = '' }: { color: LanternColor; shape?: number; className?: string }) {
  const { body, ribs } = SHAPES[shape % SHAPES.length] ?? SHAPES[0];
  const [heart, middle, edge] = SILK[color];
  const id = `silk-${color}`;
  return (
    <svg viewBox="0 0 100 148" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={id} cx="50%" cy="52%" r="58%">
          <stop offset="0.3" stopColor={heart} />
          <stop offset="0.72" stopColor={middle} />
          <stop offset="1" stopColor={edge} />
        </radialGradient>
      </defs>
      <path d="M50 0V14" stroke="#e3b65a" strokeWidth={1.5} />
      <path d={body} fill={`url(#${id})`} />
      <g fill="none" stroke={edge} strokeOpacity={0.45} strokeWidth={1.2}>
        {ribs.flatMap((rx) => [rx, rx + 8]).map((rx) => <ellipse key={rx} cx={50} cy={62} rx={rx} ry={44} />)}
      </g>
      <path d="M36 13H64L60 20H40ZM40 104H60L63 110H37Z" fill="#2a0a0c" stroke="#e3b65a" strokeWidth={1} />
      <path d="M50 110V120M44 120H56M45 121L43 144M48 121L47.500 147M52 121L52.500 147M55 121L57 144" stroke="#e3b65a" strokeWidth={1.8} strokeLinecap="round" />
    </svg>
  );
}
