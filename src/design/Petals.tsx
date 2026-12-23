const PETALS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 8) * 0.18}s`,
  time: `${2.6 + (i % 5) * 0.35}s`,
}));

/** Hoa mai petals, for a result worth celebrating. Falls once, then it's gone. */
export function Petals() {
  return (
    <div aria-hidden="true" className="petals pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {PETALS.map(({ left, delay, time }) => (
        <span key={left} style={{ left, animationDelay: delay, animationDuration: time }} />
      ))}
    </div>
  );
}
