import { Check } from 'lucide-react';
import { Link } from 'react-router';
import { useProgress } from '@/app/progress';
import { STORIES } from '@/content/library';
import { PageHeader } from '@/design/ui';
import { ComingList } from '@/design/Planned';
import { StoryArt } from './StoryArt';

export function Explore() {
  const activities = useProgress((s) => s.activities);
  const read = new Set(activities.filter((a) => a.kind === 'culture').map((a) => a.refId));
  return (
    <>
      <title>Explore Vietnam · VietLearn Pro</title>
      <PageHeader title="Explore Vietnam">Two-minute stories about the places and habits behind the words. Each one lists its sources.</PageHeader>
      <ul className="grid gap-5 sm:grid-cols-2">
        {STORIES.map((story) => (
          <li key={story.id} className="lift overflow-hidden rounded-2xl border border-line bg-card">
            <Link to={`/explore/${story.id}`} viewTransition className="block h-full">
              <StoryArt id={story.id} />
              <div className="p-5">
                <h2 className="text-xl">{story.title}</h2>
                <p className="mt-1 text-muted">{story.teaser}</p>
                <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-gold">
                  {read.has(`story:${story.id}`) ? <><Check aria-hidden="true" size={16} /> Read</> : `${story.tag} · ${story.minutes} min`}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <ComingList
        items={[
          { name: 'At the table', detail: 'Phở, bánh mì, bún chả, coffee, and how to eat with others.', tag: 'Food' },
          { name: 'The Nguyễn dynasty', detail: 'Huế, Gia Long to Bảo Đại, and life at court.', tag: 'History' },
          { name: 'The war', detail: 'How it began, what happened, and how each side remembers it.', tag: 'History' },
        ]}
      />
    </>
  );
}
