import { Drum } from '@/design/Drum';
import { LanternShape } from '@/design/Lantern';

const petals = [0, 72, 144, 216, 288];

function Blossom({ x, y, size, fill, heart }: { x: number; y: number; size: number; fill: string; heart: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {petals.map((d) => <ellipse key={d} cx={0} cy={-9} rx={6.5} ry={9} fill={fill} transform={`rotate(${d})`} />)}
      <circle r={3.5} fill={heart} />
    </g>
  );
}

/** Small drawings for the story cards. The text next to them carries the meaning. */
export function StoryArt({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="lacquer-panel relative h-36 overflow-hidden">
      {id === 'drum' && <Drum className="ambient spin absolute left-1/2 top-1/2 size-80 -translate-x-1/2 -translate-y-1/2 text-[#e3b65a]" />}
      {id === 'lanterns' && (
        <div className="flex justify-center gap-6 pt-2">
          {(['gold', 'red', 'jade', 'lotus'] as const).map((color, i) => (
            <LanternShape key={color} color={color} shape={i % 3} className="ambient sway w-16" />
          ))}
        </div>
      )}
      {id === 'tet' && (
        <svg viewBox="0 0 320 144" className="size-full" preserveAspectRatio="xMidYMid slice">
          <path d="M-5 120C60 100 90 60 160 66M60 98C70 70 66 50 84 26M325 30C260 40 230 84 160 78M262 48C250 74 256 96 240 122" fill="none" stroke="#1d0508" strokeWidth={5} strokeLinecap="round" />
          <Blossom x={84} y={36} size={1.3} fill="#f3a6bd" heart="#b0436a" /><Blossom x={36} y={100} size={1.1} fill="#f7c0d0" heart="#b0436a" />
          <Blossom x={122} y={68} size={1.5} fill="#f3a6bd" heart="#b0436a" /><Blossom x={238} y={108} size={1.3} fill="#f6cf4f" heart="#a3212b" />
          <Blossom x={204} y={72} size={1.5} fill="#ffdf76" heart="#a3212b" /><Blossom x={284} y={42} size={1.2} fill="#f6cf4f" heart="#a3212b" />
        </svg>
      )}
      {id === 'alphabet' && (
        <p lang="vi" className="flex h-full items-center justify-center gap-4 font-display text-6xl font-bold text-[#e3b65a]">
          <span>ă</span><span>ơ</span><span>đ</span><span>ế</span><span>ữ</span>
        </p>
      )}
    </div>
  );
}
