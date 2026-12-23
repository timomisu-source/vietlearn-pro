import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router';
import { useProgress } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { TONE_INFO } from '@/content/tones';
import { ToneContour } from '@/design/ToneContour';
import { ButtonLink, PageHeader, Vi } from '@/design/ui';
import { GAME_GROUPS, GAMES } from './catalog';

export function Play() {
  const dialect = useSettings((s) => s.dialect);
  const played = new Set(useProgress((s) => s.activities).map((a) => a.refId));
  return (
    <>
      <title>Play · VietLearn Pro</title>
      <PageHeader title="Play">{GAMES.length + 1} games: classics, quick reflexes, puzzles and language drills.</PageHeader>
      <section className="lacquer-panel rounded-3xl p-6 sm:p-9">
        <div aria-hidden="true" className="flex max-w-md gap-3 text-[#e3b65a]">
          {TONE_INFO.map((tone) => <ToneContour key={tone.id} contour={tone.contour[dialect]} playKey={1} className="min-w-0 flex-1" />)}
        </div>
        <h2 className="mt-4 text-3xl">Tone Sniper</h2>
        <p className="mt-2 max-w-md text-lg">Hear a word, name its tone. Ten words, about a minute.</p>
        <ButtonLink to="/play/tone-sniper" variant="onPanel" className="mt-6">Play <ArrowRight aria-hidden="true" size={18} /></ButtonLink>
      </section>
      {GAME_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`g-${group.id}`} className="mt-10">
          <h2 id={`g-${group.id}`} className="mb-4 text-2xl">{group.title}</h2>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {GAMES.filter((g) => g.group === group.id).map((g) => (
              <li key={g.id} className="lift rounded-2xl border border-line bg-card">
                <Link to={`/play/${g.id}`} viewTransition className="block h-full p-4">
                  <Vi className="block font-display text-xl font-bold text-lacquer">{g.vi}</Vi>
                  <span className="block font-semibold">{g.title}</span>
                  <span className="mt-1 hidden text-sm text-muted sm:block">{g.how}</span>
                  {played.has(`game:${g.id}`) && <span className="mt-1 flex items-center gap-1 text-sm font-semibold text-gold"><Check aria-hidden="true" size={15} /> Played</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
