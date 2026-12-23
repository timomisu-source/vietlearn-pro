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


const GOLD = '#e3b65a', CREAM = '#faf4e6', PINK = '#f3a6bd', GREEN = '#4f9a7c', DARK = '#1d0508', RED = '#c8323c';
const line = { fill: 'none', stroke: GOLD, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const bowl = (x: number, y: number, fill: string) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-52 0h104c-4 30-24 44-52 44S-48 30-52 0z" fill={fill} />
    <ellipse rx={52} ry={11} fill="#f6d9a0" />
    <path d="M-30 0q10-8 20 0t20 0t20 0" stroke="#fff" strokeWidth={3} fill="none" />
  </g>
);
const steam = (x: number, y: number) => <path className="ambient drift" d={`M${x} ${y}q-10-12 0-22t0-20M${x + 26} ${y}q-10-12 0-22t0-20`} stroke={CREAM} strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />;

/** One drawing per story, 320 by 144. */
const SCENES: Record<string, React.ReactNode> = {
  pho: <>{steam(146, 58)}{bowl(160, 76, RED)}<path d="M196 40l54-28M206 48l54-28" {...line} /></>,
  'banh-mi': <><path d="M70 92c0-34 40-52 90-52s90 18 90 52c0 10-10 16-22 16H92c-12 0-22-6-22-16z" fill="#d9963f" /><path d="M76 92c30-14 138-14 168 0" stroke={GREEN} strokeWidth={10} fill="none" /><path d="M86 82q74-18 148 0" stroke={RED} strokeWidth={6} fill="none" /><path d="M120 54l10 16M156 48l10 16M192 54l10 16" stroke="#f6d9a0" strokeWidth={4} /></>,
  'bun-cha': <>{steam(96, 54)}{bowl(110, 72, '#7e1620')}<g fill="#8a4a22"><circle cx={96} cy={72} r={9} /><circle cx={122} cy={74} r={9} /></g><g fill={GREEN}><ellipse cx={230} cy={92} rx={40} ry={16} /><ellipse cx={214} cy={76} rx={20} ry={10} /><ellipse cx={244} cy={72} rx={22} ry={11} /></g></>,
  coffee: <><path d="M128 34h64l-6 18h-52z" fill="#c9c9c9" /><path d="M140 22h40v12h-40z" fill="#a8a8a8" /><path d="M122 56h76l-8 70h-60z" fill="none" stroke={CREAM} strokeWidth={4} /><path d="M128 92h64l-4 30h-56z" fill="#3b1d0f" /><path d="M130 112h60l-1 10h-58z" fill={CREAM} /><circle className="ambient drip" cx={160} cy={62} r={4} fill="#7a4524" /></>,
  regions: <><path d="M172 12c22 8 24 24 6 36s2 26 14 40-2 40-42 46c16-18 20-30 6-42s-6-30 4-38-26-6-24-24 20-24 36-18z" fill={GREEN} /><g fill={GOLD}><circle cx={158} cy={30} r={6} /><circle cx={166} cy={74} r={6} /><circle cx={160} cy={116} r={6} /></g></>,
  table: <><ellipse cx={160} cy={96} rx={120} ry={34} fill="#6b3a1a" />{bowl(160, 66, '#2b5fa0')}<g fill={CREAM}><circle cx={74} cy={94} r={17} /><circle cx={246} cy={94} r={17} /></g><path d="M214 118l60-20M220 126l60-20" {...line} /></>,
  dynasties: <><path d="M0 106h320v38H0z" fill="#14414a" />{[60, 100, 140, 180, 220, 260].map((x) => <path key={x} d={`M${x} 140l6-52 6 52z`} fill="#8b6a4a" />)}<path d="M96 96h128l-18 22h-92z" fill="#5a2c14" /><path d="M160 96V26l52 56h-52" fill={RED} /></>,
  nguyen: <><path d="M46 128V84h228v44" fill="#7e1620" /><path d="M140 128v-24q20-22 40 0v24z" fill={DARK} /><path d="M30 86q20-4 30-24h200q10 20 30 24zM92 60q12-4 18-20h100q6 16 18 20z" fill={GOLD} /><path d="M160 40V14h24l-8 8 8 8h-24" fill={RED} /></>,
  'hue-court': <><ellipse cx={104} cy={96} rx={42} ry={14} fill={DARK} /><path d="M62 62h84v34H62z" fill={RED} /><ellipse cx={104} cy={62} rx={42} ry={14} fill="#f6d9a0" /><path d="M150 26l-30 30M170 44l-36 22" {...line} /><path d="M236 20v74" {...line} /><ellipse cx={236} cy={106} rx={24} ry={26} fill="#a5672c" /><path d="M228 22h16M228 36h16" {...line} /></>,
  independence: <><path d="M60 130h200M84 130v-20h152v20" {...line} /><path d="M160 110V16" {...line} /><path className="ambient flag" d="M162 18h86v52h-86z" fill={RED} /><path d="M205 28l5 13h14l-11 9 4 14-12-8-12 8 4-14-11-9h14z" fill="#ffdf4d" /></>,
  war: <><path d="M160 130c-2-30-2-50 0-70" stroke={GREEN} strokeWidth={5} fill="none" /><Blossom x={160} y={52} size={2.4} fill={CREAM} heart={GOLD} /><path d="M160 104q-30-4-40-26 30 0 40 26zM160 92q28-2 38-24-28 0-38 24z" fill={GREEN} /></>,
  'after-war': <><path d="M0 100q40-14 80 0t80 0t80 0t80 0v44H0z" fill="#14414a" /><path d="M96 92h128l-22 26h-84z" fill="#6b3a1a" /><path d="M160 92V34l40 48h-40M154 92V46l-34 38h34" fill={CREAM} /><circle cx={262} cy={34} r={16} fill={GOLD} /></>,
  'doi-moi': <><path d="M0 116h320v28H0z" fill="#2f6b3f" />{[50, 90, 130, 170, 210, 250].map((x) => <path key={x} d={`M${x} 124q0-40 22-64M${x} 124q-4-30-18-44`} {...line} />)}<g fill={GOLD}>{[72, 112, 152, 192, 232, 272].map((x) => <ellipse key={x} cx={x} cy={58} rx={5} ry={11} transform={`rotate(35 ${x} 58)`} />)}</g></>,
  'mid-autumn': <><circle cx={226} cy={56} r={40} fill="#fff0b8" /><path d="M222 82c0-20 6-28 6-36M208 50c4-18 36-18 40 0z" stroke="#c8962e" strokeWidth={4} fill="#c8962e" /><path className="ambient sway" d="M96 30l12 34h36l-29 21 11 34-30-21-30 21 11-34-29-21h36z" fill={RED} stroke={GOLD} strokeWidth={3} /></>,
  'ao-dai': <><circle cx={160} cy={24} r={13} fill="#f1c9a5" /><path d="M132 24l28-20 28 20z" fill="#e9d29a" /><path d="M150 38h20l10 28-6 2 18 66q-32 8-64 0l18-66-6-2z" fill={PINK} /><path d="M160 76l8 56" stroke={CREAM} strokeWidth={3} /><Blossom x={76} y={92} size={1.6} fill={PINK} heart="#b0436a" /><Blossom x={246} y={60} size={1.3} fill={PINK} heart="#b0436a" /></>,
  family: <>{[[84, 46, 20, GREEN], [134, 58, 17, RED], [186, 48, 19, GOLD], [234, 78, 13, PINK]].map(([x, y, r, c]) => <g key={String(x)} fill={String(c)}><circle cx={Number(x)} cy={Number(y)} r={Number(r)} /><path d={`M${Number(x) - Number(r) * 1.4} 134q0-${Number(r) * 3} ${Number(r) * 1.4}-${Number(r) * 3}t${Number(r) * 1.4} ${Number(r) * 3}z`} /></g>)}</>,
  provinces: <><path d="M172 12c22 8 24 24 6 36s2 26 14 40-2 40-42 46c16-18 20-30 6-42s-6-30 4-38-26-6-24-24 20-24 36-18z" fill={RED} stroke={GOLD} strokeWidth={3} /><path d="M140 36l50 8M150 74l34-6M146 108l36 2" {...line} /></>,
  'clean-air': <><circle cx={250} cy={36} r={20} fill={GOLD} /><g fill={CREAM}><ellipse cx={90} cy={40} rx={46} ry={14} /><ellipse cx={130} cy={52} rx={38} ry={12} /></g><circle cx={112} cy={112} r={18} fill="none" stroke={CREAM} strokeWidth={5} /><circle cx={208} cy={112} r={18} fill="none" stroke={CREAM} strokeWidth={5} /><path d="M112 112l30-30h38l28 30M142 82l-8-14h-14" stroke={GREEN} strokeWidth={8} fill="none" /></>,
  salt: <><path d="M0 96q40-14 80 0t80 0t80 0t80 0v48H0z" fill="#2c6a66" /><path d="M90 96V44M120 96V56M150 96V36" stroke={GREEN} strokeWidth={5} /><g fill={CREAM}><path d="M220 40l14 14-14 14-14-14z" /><path d="M254 70l10 10-10 10-10-10z" /><path d="M196 84l8 8-8 8-8-8z" /></g></>,
  storms: <><g fill={CREAM}><ellipse cx={130} cy={44} rx={60} ry={24} /><ellipse cx={188} cy={52} rx={52} ry={20} /></g><path d="M110 74l-12 26M144 74l-12 26M178 76l-12 26M212 76l-12 26" {...line} /><path d="M0 118q40-12 80 0t80 0t80 0t80 0v26H0z" fill="#14414a" /></>,
  rail: <><path d="M20 118h280M20 132h280" {...line} /><path d="M50 108V62h150q58 8 80 46z" fill={CREAM} /><path d="M70 74h36v18H70zM120 74h36v18h-36zM170 74h30l22 18h-52z" fill="#2b5fa0" /><path d="M50 100h224" stroke={RED} strokeWidth={6} /></>,
  ageing: <>{[[96, 50, 20, GOLD], [164, 66, 17, RED], [224, 90, 11, PINK]].map(([x, y, r, c]) => <g key={String(x)} fill={String(c)}><circle cx={Number(x)} cy={Number(y)} r={Number(r)} /><path d={`M${Number(x) - Number(r) * 1.4} 134q0-${Number(r) * 3} ${Number(r) * 1.4}-${Number(r) * 3}t${Number(r) * 1.4} ${Number(r) * 3}z`} /></g>)}<path d="M62 134V74q12-10 16 4" {...line} /></>,
  qr: <><rect x={104} y={16} width={112} height={112} rx={10} fill={CREAM} /><g fill={DARK}><path d="M116 28h30v30h-30zM174 28h30v30h-30zM116 86h30v30h-30z" /><path d="M156 30h10v20h-10zM154 66h20v12h-20zM184 70h20v20h-20zM160 92h14v24h-14zM186 102h18v14h-18zM118 68h24v10h-24z" /></g></>,
  factory: <><path d="M60 130V66l44 26V66l44 26V66l44 26V34h24v96z" fill="#8b6a4a" /><g fill={GOLD}><path d="M76 104h20v14H76zM120 104h20v14h-20zM164 104h20v14h-20z" /></g><rect x={236} y={76} width={48} height={48} fill={GREEN} /><path d="M236 88h-12M236 112h-12M284 88h12M284 112h12M248 76V64M272 76V64" {...line} /></>,
  visitors: <><circle cx={250} cy={36} r={18} fill={GOLD} /><path d="M0 104q40-12 80 0t80 0t80 0t80 0v40H0z" fill="#2c6a66" /><path d="M40 104l26-58 22 58zM214 104l34-42 30 42z" fill={GREEN} /><path d="M110 100h100l-16 18h-68z" fill="#6b3a1a" /><path d="M158 100V30l42 56h-42" fill={RED} /></>,
  football: <><circle cx={112} cy={90} r={34} fill={CREAM} /><path d="M112 74l15 11-6 18h-18l-6-18z" fill={DARK} /><path d="M188 134V18" {...line} /><path className="ambient flag" d="M190 20h90v54h-90z" fill={RED} /><path d="M235 30l5 13h14l-11 9 4 14-12-8-12 8 4-14-11-9h14z" fill="#ffdf4d" /></>,
  mekong: <><path d="M0 98q40-12 80 0t80 0t80 0t80 0v46H0z" fill="#2c6a66" /><path d="M60 92h170l-28 28H88z" fill="#6b3a1a" /><path d="M196 92l20-78" {...line} /><path d="M208 26c-10 2-12 24 2 26s22-18 10-24z" fill="#e8a13a" /><path d="M214 26l-6-12M216 26l8-12" stroke={GREEN} strokeWidth={4} /><path d="M118 92q14-30 28 0z" fill="#e9d29a" /></>,
};

/** Small drawings for the story cards. The text next to them carries the meaning. */
export function StoryArt({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="lacquer-panel relative h-36 overflow-hidden">
      {SCENES[id] && <svg viewBox="0 0 320 144" className="size-full">{SCENES[id]}</svg>}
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
