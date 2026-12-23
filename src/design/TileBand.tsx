import { useId } from 'react';

/** A strip of gạch bông, the patterned cement tiles on the floors of old Vietnamese houses. */
export function TileBand({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={`h-8 w-full ${className}`}>
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
          <rect width="32" height="32" className="fill-card" />
          <path d="M16 2C20 9 23 12 30 16C23 20 20 23 16 30C12 23 9 20 2 16C9 12 12 9 16 2Z" className="fill-lacquer" />
          <circle cx="16" cy="16" r="4.5" className="fill-leaf" />
          <path d="M0 0H9A9 9 0 0 1 0 9ZM32 0V9A9 9 0 0 1 23 0ZM0 32V23A9 9 0 0 1 9 32ZM32 32H23A9 9 0 0 1 32 23Z" className="fill-jade" />
        </pattern>
      </defs>
      <rect width="100%" height="32" fill={`url(#${id})`} />
    </svg>
  );
}
