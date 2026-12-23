import { Check, Headphones } from 'lucide-react';
import { Link } from 'react-router';
import { useProgress } from '@/app/progress';
import { EPISODES, READINGS } from '@/content/library';
import { LacSays } from '@/design/Mascot';
import { PageHeader, Vi } from '@/design/ui';

export function Read() {
  const done = new Set(useProgress((s) => s.activities).map((a) => a.refId));
  const card = (to: string, level: string, title: string, heading: string, detail: string, ref: string) => (
    <li key={to} className="lift rounded-2xl border border-line bg-card">
      <Link to={to} viewTransition className="flex h-full items-start gap-4 p-5">
        <span className="lacquer-panel grid size-12 shrink-0 place-items-center rounded-xl font-bold text-[#e3b65a]">{level}</span>
        <span>
          <Vi className="block font-display text-xl font-bold">{heading}</Vi>
          <span className="block">{title}</span>
          <span className="mt-1 flex items-center gap-1 text-sm text-muted">{done.has(ref) ? <><Check aria-hidden="true" size={15} /> Finished</> : detail}</span>
        </span>
      </Link>
    </li>
  );
  return (
    <>
      <title>Read and listen · VietLearn Pro</title>
      <PageHeader title="Read and listen">Short passages and audio episodes, from your first sentences to real paragraphs.</PageHeader>
      <LacSays vi="Cùng đọc nào!">Tap any word to see what it means.</LacSays>
      <h2 className="mb-4 mt-8 text-2xl">Reading passages</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {READINGS.map((r) => card(`/read/${r.id}`, r.level, r.title, r.heading, `${r.sentences.length} sentences`, `read:${r.id}`))}
      </ul>
      <h2 className="mb-4 mt-10 flex items-center gap-2 text-2xl"><Headphones aria-hidden="true" /> Audio episodes</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {EPISODES.map((e) => card(`/listen/${e.id}`, e.level, e.title, e.heading, e.summary, `episode:${e.id}`))}
      </ul>
    </>
  );
}
