const CENTER = 200;
const around = (count: number) => Array.from({ length: count }, (_, i) => (i * 360) / count);
const polar = (radius: number, degrees: number) => {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return `${(CENTER + radius * Math.cos(angle)).toFixed(1)},${(CENTER + radius * Math.sin(angle)).toFixed(1)}`;
};

/** Fourteen rays, like the Ngọc Lũ drum. */
const RAYS = around(28).map((degrees, i) => polar(i % 2 === 0 ? 62 : 22, degrees)).join(' ');
const TEETH = (inner: number, outer: number, count: number) =>
  around(count * 2).map((degrees, i) => polar(i % 2 === 0 ? outer : inner, degrees)).join(' ');
/** A long-billed bird in flight, drawn at the top of its ring. */
const BIRD = 'M171 72 L196 64 Q203 57 210 62 L231 66 L210 69 Q206 73 199 73 L184 91 L189 74 L171 82 Z';

/** The face of a Đông Sơn bronze drum, in line with real ones: sun, dots, saw-teeth and a ring of birds. */
export function Drum({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={2}>
      <polygon points={RAYS} fill="currentColor" stroke="none" />
      {[70, 90, 102, 148, 160, 178, 194].map((r) => <circle key={r} cx={CENTER} cy={CENTER} r={r} />)}
      {around(28).map((d) => <circle key={d} cx={CENTER} cy={CENTER - 80} r={4} transform={`rotate(${d} ${CENTER} ${CENTER})`} />)}
      {around(10).map((d) => <path key={d} d={BIRD} fill="currentColor" stroke="none" transform={`rotate(${d} ${CENTER} ${CENTER})`} />)}
      {around(44).map((d) => <circle key={d} cx={CENTER} cy={CENTER - 154} r={2.5} transform={`rotate(${d} ${CENTER} ${CENTER})`} />)}
      <polygon points={TEETH(162, 176, 60)} />
      <polygon points={TEETH(180, 192, 72)} />
    </svg>
  );
}
