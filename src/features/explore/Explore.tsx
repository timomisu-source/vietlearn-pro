import { Check } from 'lucide-react';
import { Link, useSearchParams } from 'react-router';
import { useProgress } from '@/app/progress';
import { STORIES, STORY_TOPICS } from '@/content/library';
import { PageHeader } from '@/design/ui';
import { StoryArt } from './StoryArt';

export function Explore() {
  const activities = useProgress((s) => s.activities);
  const read = new Set(activities.filter((a) => a.kind === 'culture').map((a) => a.refId));
  const [params, setParams] = useSearchParams();
  const view = params.get('view') ?? 'all';
  const shown = STORIES.filter((s) => view === 'all' || s.topic === view);
  const timeline = STORIES.filter((s) => s.year !== undefined).sort((a, b) => (a.year ?? 0) - (b.year ?? 0));
  const tabs = [{ id: 'all', title: `All ${STORIES.length}` }, ...STORY_TOPICS, { id: 'timeline', title: 'Timeline' }];
  return (
    <>
      <title>Explore Vietnam · VietLearn Pro</title>
      <PageHeader title="Explore Vietnam">Two-minute stories about the places and habits behind the words. Each one lists its sources.</PageHeader>
      <div role="group" aria-label="Show" className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.id} type="button" aria-pressed={view === t.id} onClick={() => setParams(t.id === 'all' ? {} : { view: t.id }, { replace: true })}
            className="min-h-11 rounded-full border border-control bg-card px-4 font-semibold aria-pressed:border-lacquer aria-pressed:bg-lacquer aria-pressed:text-on-lacquer">
            {t.title}
          </button>
        ))}
      </div>
      {view === 'timeline' ? (
        <ol className="max-w-2xl border-l-2 border-line">
          {timeline.map((story) => (
            <li key={story.id} className="settle relative pb-8 pl-7">
              <span aria-hidden="true" className="absolute -left-[9px] top-1.5 size-4 rounded-full border-2 border-paper bg-lacquer" />
              <p className="font-display text-2xl font-bold text-gold">{(story.year ?? 0) < 0 ? `c. ${-(story.year ?? 0)} BCE` : story.year}</p>
              <Link to={`/explore/${story.id}`} viewTransition className="block py-2.5 text-lg font-semibold underline underline-offset-4">{story.title}</Link>
              <p className="text-muted">{story.teaser}</p>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2">
          {shown.map((story) => (
            <li key={story.id} className="lift overflow-hidden rounded-2xl border border-line bg-card">
              <Link to={`/explore/${story.id}`} viewTransition className="block h-full">
                <StoryArt id={story.id} />
                <div className="p-5">
                  <h2 className="text-xl">{story.title}</h2>
                  <p className="mt-1 text-muted">{story.teaser}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-gold">
                    {read.has(`story:${story.id}`) ? <><Check aria-hidden="true" size={16} /> Read</> : `${STORY_TOPICS.find((t) => t.id === story.topic)?.title} · ${story.minutes} min`}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
