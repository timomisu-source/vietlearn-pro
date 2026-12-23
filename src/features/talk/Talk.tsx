import { Check } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useProgress } from '@/app/progress';
import { SCENARIOS } from '@/content/library';
import { LacSays } from '@/design/Mascot';
import { PageHeader, Vi } from '@/design/ui';

const THEMES = ['All', ...new Set(SCENARIOS.map((s) => s.theme))];

export function Talk() {
  const done = new Set(useProgress((s) => s.activities).map((a) => a.refId));
  const [theme, setTheme] = useState('All');
  const [level, setLevel] = useState('All levels');
  const shown = SCENARIOS.filter((s) => (theme === 'All' || s.theme === theme) && (level === 'All levels' || s.level === level)).sort((a, b) => a.level.localeCompare(b.level));
  return (
    <>
      <title>Talk · VietLearn Pro</title>
      <PageHeader title="Talk">{SCENARIOS.length} conversations you can have without anyone watching. Hear them, choose your reply, and get a gentle nudge when it misses.</PageHeader>
      <LacSays vi="Nói chuyện nhé!">Say your reply out loud before you tap it.</LacSays>
      <div role="group" aria-label="Theme" className="my-6 flex flex-wrap gap-2">
        {THEMES.map((t) => (
          <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}
            className="min-h-11 rounded-full border border-control bg-card px-4 font-semibold aria-pressed:border-lacquer aria-pressed:bg-lacquer aria-pressed:text-on-lacquer">
            {t}
          </button>
        ))}
      </div>
      <label className="mb-4 flex items-center gap-3 font-semibold">Level
        <select value={level} onChange={(e) => setLevel(e.target.value)} className="min-h-11 rounded-xl border border-control bg-card px-3">
          {['All levels', ...[...new Set(SCENARIOS.map((s) => s.level))].sort()].map((l) => <option key={l}>{l}</option>)}
        </select>
      </label>
      {shown.length === 0 && <p>No conversations at that level and theme yet. Try another.</p>}
      <ul className="grid gap-4 sm:grid-cols-2">
        {shown.map((s) => (
          <li key={s.id} className="lift rounded-2xl border border-line bg-card">
            <Link to={`/talk/${s.id}`} viewTransition className="flex h-full items-start gap-4 p-5">
              <span className="lacquer-panel grid size-12 shrink-0 place-items-center rounded-xl font-bold text-[#e3b65a]">{s.level}</span>
              <span>
                <Vi className="block font-display text-xl font-bold">{s.heading}</Vi>
                <span className="block">{s.title}</span>
                <span className="mt-1 flex items-center gap-1 text-sm text-muted">{done.has(`talk:${s.id}`) ? <><Check aria-hidden="true" size={15} /> Done</> : s.theme}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
