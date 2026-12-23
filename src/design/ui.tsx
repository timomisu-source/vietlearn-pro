import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router';
import { TileBand } from './TileBand';

/** Marks Vietnamese text so screen readers and browsers pronounce it correctly. */
export function Vi({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span lang="vi" className={className}>
      {children}
    </span>
  );
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-semibold transition active:translate-y-0.5 disabled:opacity-50';
const variants = {
  primary: `${base} bg-lacquer text-on-lacquer hover:brightness-110`,
  quiet: `${base} border border-control bg-card text-ink hover:border-ink`,
  onPanel: `${base} bg-[#faf4e6] text-[#7e1620] hover:bg-white`,
} as const;
type Variant = keyof typeof variants;

export function Button({ variant = 'primary', className = '', ...props }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type="button" className={`${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ variant = 'primary', className = '', ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link viewTransition className={`${variants[variant]} ${className}`} {...props} />;
}

export function PageHeader({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-8 max-w-2xl">
      <TileBand className="unroll mb-5 max-w-64 rounded" />
      <h1 className="text-3xl sm:text-4xl">{title}</h1>
      {children && <p className="mt-3 text-lg text-muted">{children}</p>}
    </header>
  );
}

export function Notice({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div role="status" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border-l-4 border-leaf bg-card px-4 py-3">
      <p>{children}</p>
      {action}
    </div>
  );
}

export interface Option<T extends string | number> {
  value: T;
  label: ReactNode;
  detail?: ReactNode;
}

/** Native radio buttons, so arrow keys and screen readers work without extra code. */
export function Choices<T extends string | number>({
  legend, name, options, value, onChange, columns = false,
}: {
  legend: ReactNode;
  name: string;
  options: readonly Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
  columns?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">{legend}</legend>
      <div className={columns ? 'grid gap-3 sm:grid-cols-3' : 'grid gap-3'}>
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-12 items-center gap-3 rounded-xl border border-control bg-card px-4 py-3 transition has-checked:border-lacquer has-checked:ring-1 has-checked:ring-lacquer has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-jade"
          >
            <input
              type="radio"
              name={name}
              className="size-4 shrink-0 accent-lacquer focus-visible:outline-none"
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span>
              <span className="block font-semibold">{option.label}</span>
              {option.detail && <span className="block text-sm text-muted">{option.detail}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export const DIALECT_OPTIONS = [
  { value: 'south', label: 'Southern', detail: 'As spoken in Saigon. Five tone sounds.' },
  { value: 'north', label: 'Northern', detail: 'As spoken in Hanoi. Six tone sounds.' },
] as const;
export const MINUTE_OPTIONS = [
  { value: 5, label: '5 minutes', detail: 'A quick win' },
  { value: 10, label: '10 minutes', detail: 'Steady progress' },
  { value: 20, label: '20 minutes', detail: 'A deep dive' },
] as const;
