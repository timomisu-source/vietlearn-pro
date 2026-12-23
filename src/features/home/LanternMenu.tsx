import { Pause, Play } from 'lucide-react';
import { Link } from 'react-router';
import { useSettings } from '@/app/settings';
import { Drum } from '@/design/Drum';
import { LanternShape, type LanternColor } from '@/design/Lantern';
import { Vi } from '@/design/ui';

const AVENUES: readonly { to: string; vi: string; title: string; detail: string; color: LanternColor }[] = [
  { to: '/learn', vi: 'Học', title: 'Learn', detail: 'Tones, phrases, path', color: 'orange' },
  { to: '/practice', vi: 'Ôn', title: 'Practice', detail: 'Cards and quizzes', color: 'gold' },
  { to: '/talk', vi: 'Nói', title: 'Talk', detail: '30 conversations', color: 'red' },
  { to: '/read', vi: 'Đọc', title: 'Read', detail: 'Passages, episodes', color: 'blue' },
  { to: '/play', vi: 'Chơi', title: 'Play', detail: 'Games and classics', color: 'jade' },
  { to: '/explore', vi: 'Đi', title: 'Explore', detail: 'Food, history, life', color: 'lotus' },
];

/** The front door: Hội An at dusk, one lantern for each way to learn. */
export function LanternMenu({ greeting }: { greeting: string }) {
  const { motion, update } = useSettings();
  const calm = motion === 'calm';
  return (
    <section className="lacquer-panel relative isolate overflow-hidden rounded-3xl pb-24 pt-8 sm:pb-32 sm:pt-10">
      <Drum className="ambient spin absolute -right-24 -top-28 -z-10 size-96 text-[#e3b65a] opacity-30 sm:-right-16 sm:size-[30rem]" />
      <Riverside />
      <div className="px-6 sm:px-10">
        <h1 className="text-4xl sm:text-5xl"><Vi>{greeting}</Vi></h1>
        <p className="mt-2 text-lg">Pick a lantern. Where to today?</p>
      </div>
      <nav aria-label="Ways to learn" className="mt-4">
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(6.5rem,1fr))] lg:grid-cols-6">
          {AVENUES.map(({ to, vi, title, detail, color }, i) => (
            <li key={to} className="relative text-center">
              <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 h-5 w-full">
                <path d="M0 2Q50 26 100 2" fill="none" stroke="#e3b65a" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
              </svg>
              <Link to={to} viewTransition className="lantern block px-1 pb-5 pt-3.5">
                <span className="ambient sway relative mx-auto block w-[6.4rem] max-w-full" style={{ animationDelay: `${i * -1.3}s` }}>
                  <LanternShape color={color} shape={i} className="w-full" />
                  <Vi className="absolute inset-x-3 top-[42%] -translate-y-1/2 font-display text-[1.3rem] font-bold leading-tight text-[#3a0a10]">{vi}</Vi>
                </span>
                <span className="mt-1 block font-semibold">{title}</span>
                <span className="block break-words text-sm leading-snug">{detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        onClick={() => update({ motion: calm ? 'full' : 'calm' })}
        className="absolute bottom-3 right-3 grid size-12 place-items-center rounded-full bg-[#1d0508]/70 text-[#faf4e6]"
        aria-label={calm ? 'Start the background movement' : 'Stop the background movement'}
      >
        {calm ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
      </button>
    </section>
  );
}

const HOUSES = [
  { x: 0, w: 92, h: 62 }, { x: 88, w: 70, h: 84 }, { x: 154, w: 104, h: 56 }, { x: 254, w: 76, h: 78 },
  { x: 326, w: 98, h: 60 }, { x: 420, w: 68, h: 90 }, { x: 484, w: 110, h: 58 }, { x: 590, w: 80, h: 80 },
  { x: 666, w: 96, h: 62 }, { x: 758, w: 72, h: 86 }, { x: 826, w: 100, h: 58 }, { x: 922, w: 80, h: 76 },
];

/** Tile-roofed shophouses with their lights on the river. */
function Riverside() {
  return (
    <svg viewBox="0 0 1000 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 w-full sm:h-40">
      {HOUSES.map(({ x, w, h }, i) => {
        const top = 112 - h;
        return (
          <g key={x}>
            <rect x={x + 5} y={top + 16} width={w - 10} height={h - 16} fill={i % 2 ? '#33090f' : '#2a070c'} />
            <path d={`M${x - 3} ${top + 20}Q${x + 7} ${top + 15} ${x + 15} ${top}H${x + w - 15}Q${x + w - 7} ${top + 15} ${x + w + 3} ${top + 20}Z`} fill="#1a0306" />
            {[0.27, 0.6].map((at, j) => (
              <rect key={at} x={x + w * at} y={top + 32} width={12} height={17} rx={2} fill="#f7c95a" className="ambient flicker" style={{ animationDelay: `${(i * 0.7 + j) * -1.1}s` }} />
            ))}
          </g>
        );
      })}
      <rect y={112} width={1000} height={58} fill="#1a0509" />
      {HOUSES.map(({ x, w }, i) => (
        <path key={x} d={`M${x + 16} ${124 + (i % 3) * 5}h${w - 44}M${x + 28} ${140 + (i % 2) * 6}h${w - 62}`} stroke="#f7c95a" strokeWidth={2.5} strokeLinecap="round" className="ambient ripple" style={{ animationDelay: `${i * -0.8}s` }} />
      ))}
      {[150, 470, 790].map((x, i) => (
        <g key={x} className="ambient drift" style={{ animationDelay: `${i * -7}s` }}>
          <path d={`M${x} 150l5 10h20l5-10-8 3-7-7-7 7z`} fill="#f3a9b9" />
          <circle cx={x + 15} cy={151} r={3.5} fill="#fff0b8" />
        </g>
      ))}
    </svg>
  );
}
