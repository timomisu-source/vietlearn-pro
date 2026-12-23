/** Lạc, the app's own bird, after the long-beaked Lạc birds on the Đông Sơn bronze drums. */
import type { ReactNode } from 'react';
import { Vi } from './ui';

export type Mood = 'hello' | 'cheer' | 'think' | 'sleepy' | 'proud';

export function Lac({ mood = 'hello', className = 'w-24' }: { mood?: Mood; className?: string }) {
  const happy = mood === 'cheer' || mood === 'proud';
  return (
    <svg viewBox="0 0 120 130" aria-hidden="true" className={`lac lac-${mood} ${className}`}>
      {/* legs */}
      <path d="M52 100l-4 22m-8 3h16M70 100l6 22m-8 3h16" stroke="#c8862e" strokeWidth={4} strokeLinecap="round" fill="none" />
      {/* tail */}
      <path d="M38 80C18 82 10 94 4 108c14-4 22-6 30-12zM40 88C28 96 24 104 22 116c10-8 18-12 24-16z" fill="#1f6f5c" />
      {/* body */}
      <ellipse cx={62} cy={80} rx={30} ry={24} fill="#a3212b" />
      <ellipse cx={68} cy={87} rx={19} ry={15} fill="#f6e2b8" />
      <path d="M61 84l4 5 4-5 4 5 4-5" stroke="#a3212b" strokeWidth={1.6} fill="none" />
      {/* wing */}
      <g className="lac-wing">
        <path d="M46 68c-18 0-30 8-36 20 12 0 14 4 26 4s22-6 24-18z" fill="#e3b65a" />
        <path d="M22 84l16-6M30 89l16-9" stroke="#a3212b" strokeWidth={2} strokeLinecap="round" />
      </g>
      {/* neck and head */}
      <g className="lac-head">
        <path d="M70 70C66 56 62 48 66 40l20 6c-4 8-2 18 2 26z" fill="#a3212b" />
        <circle cx={76} cy={36} r={20} fill="#a3212b" />
        {/* crest */}
        <path d="M64 22C50 14 36 16 26 24c14-1 22 3 32 10zM68 18C62 6 50 2 38 4c12 5 16 11 22 21z" fill="#e3b65a" />
        {/* long beak */}
        <path d="M92 32c10 0 20 4 26 14-10-4-18-3-28-2z" fill="#e8a13a" />
        <path d="M90 43c8 1 15 3 20 8-8-1-14 0-22-2z" fill="#c8862e" />
        <circle cx={80} cy={32} r={8.5} fill="#fff8e8" />
        {mood === 'sleepy' ? (
          <path d="M74 33q6 4 12 0" stroke="#2a1a12" strokeWidth={2.4} strokeLinecap="round" fill="none" />
        ) : happy ? (
          <path d="M74 34q6-7 12 0" stroke="#2a1a12" strokeWidth={2.8} strokeLinecap="round" fill="none" />
        ) : (
          <g className="lac-eye"><circle cx={mood === 'think' ? 80 : 82} cy={mood === 'think' ? 29 : 32} r={4.2} fill="#2a1a12" /><circle cx={mood === 'think' ? 81.5 : 83.5} cy={mood === 'think' ? 27.5 : 30.5} r={1.4} fill="#fff" /></g>
        )}
        <circle cx={72} cy={44} r={4} fill="#f3a6bd" opacity={0.75} />
      </g>
      {mood === 'sleepy' && <text x={98} y={22} fontSize={16} fill="currentColor" className="lac-zzz">z</text>}
      {happy && <path d="M104 16l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5zM14 40l2 4.5 4.500 2-4.500 2-2 4.500-2-4.500-4.500-2 4.500-2z" fill="#e3b65a" />}
    </svg>
  );
}

/** Lạc with something to say. */
export function LacSays({ mood = 'hello', vi, children, size = 'w-20 sm:w-24' }: { mood?: Mood; vi?: string; children: ReactNode; size?: string }) {
  return (
    <div className="flex items-end gap-3">
      <Lac mood={mood} className={`shrink-0 ${size}`} />
      <p className="settle relative mb-4 rounded-2xl rounded-bl-none border border-line bg-card px-4 py-3 text-ink">
        {vi && <Vi className="block font-display text-lg font-bold">{vi}</Vi>}
        {children}
      </p>
    </div>
  );
}
