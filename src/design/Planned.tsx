import type { ReactNode } from 'react';
import { ButtonLink, PageHeader } from './ui';

export interface PlannedItem {
  name: ReactNode;
  detail: string;
  tag?: string;
}

export function ComingList({ items }: { items: readonly PlannedItem[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl">Coming here</h2>
      <ul className="mt-3 max-w-2xl divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.detail} className="flex items-baseline justify-between gap-4 py-4">
            <span>
              <span className="block font-semibold">{item.name}</span>
              <span className="text-muted">{item.detail}</span>
            </span>
            {item.tag && <span className="shrink-0 text-sm font-semibold text-gold">{item.tag}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** An area that isn't built yet: says so, and shows what is coming. */
export function Planned({ title, intro, items }: { title: string; intro: string; items: readonly PlannedItem[] }) {
  return (
    <>
      <title>{`${title} · VietLearn Pro`}</title>
      <PageHeader title={title}>{intro}</PageHeader>
      <ComingList items={items} />
      <p className="mt-8 text-muted">This part isn’t ready yet. Until it is, the first phrases will get you talking.</p>
      <ButtonLink to="/learn/phrases" variant="quiet" className="mt-4">Learn your first phrases</ButtonLink>
    </>
  );
}
