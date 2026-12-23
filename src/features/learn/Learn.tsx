import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router';
import { useSettings } from '@/app/settings';
import { useProgress } from '@/app/progress';
import { LEVEL_PLANS } from '@/content/curriculum';
import { LESSONS } from '@/content/lessons';
import { ButtonLink, PageHeader } from '@/design/ui';

export function Learn() {
  const startLevel = useSettings((s) => s.startLevel);
  const activities = useProgress((s) => s.activities);
  const done = new Set(activities.map((a) => a.refId));
  const next = LESSONS.find((l) => !done.has(`lesson:${l.id}`));

  return (
    <>
      <title>Learn · VietLearn Pro</title>
      <PageHeader title="Your path, north to south">
        Seven levels, each named for a stop on the way from Hà Nội to Cà Mau. A0 is ready now; the other levels are being written one at a time.
      </PageHeader>
      <p className="mb-8 flex flex-wrap gap-3">
        {next && <ButtonLink to={`/learn/${next.id}`}>{next.id === 'a0-01' ? 'Start lesson 1' : `Continue: ${next.title}`}</ButtonLink>}
        <ButtonLink to="/practice" variant="quiet">Practice and review</ButtonLink>
        <ButtonLink to="/talk" variant="quiet">Conversations</ButtonLink>
        <ButtonLink to="/read" variant="quiet">Read and listen</ButtonLink>
      </p>
      <ol className="border-l-2 border-line">
        {LEVEL_PLANS.map((plan) => (
          <li key={plan.level} className="relative pb-10 pl-7">
            <span aria-hidden="true" className={`absolute -left-[9px] top-2.5 size-4 rounded-full border-2 border-paper ${plan.level === startLevel ? 'bg-lacquer' : 'bg-control'}`} />
            <h2 className="text-2xl">
              {plan.level} · {plan.title}
            </h2>
            <p className="text-sm font-semibold text-gold">
              <span lang="vi">{plan.stop}</span> · {plan.lessons} lesson parts{plan.level !== 'A0' && ' planned'}{plan.level === startLevel && ' · You start here'}
            </p>
            <p className="mt-2 max-w-xl">{plan.canDo}</p>
            {plan.level === 'A0' && (
              <>
                <ButtonLink to="/learn/tones" className="mt-4">
                  Explore the six tones <ArrowRight aria-hidden="true" size={18} />
                </ButtonLink>
                <ButtonLink to="/learn/phrases" variant="quiet" className="ml-3 mt-4">First phrases</ButtonLink>
                <details className="mt-4 max-w-xl" open={Boolean(next)}>
                  <summary className="min-h-11 cursor-pointer py-2 font-semibold text-lacquer">
                    All {LESSONS.length} lessons in A0 · {LESSONS.filter((l) => done.has(`lesson:${l.id}`)).length} done
                  </summary>
                  <ol className="mt-2 divide-y divide-line">
                    {LESSONS.map((lesson, n) => (
                      <li key={lesson.id}>
                        <Link to={`/learn/${lesson.id}`} viewTransition className="flex min-h-12 items-center gap-3 py-2">
                          <span className={`grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${done.has(`lesson:${lesson.id}`) ? 'border-jade text-jade' : lesson === next ? 'border-lacquer text-lacquer' : 'border-line text-muted'}`}>
                            {done.has(`lesson:${lesson.id}`) ? <Check aria-hidden="true" size={16} /> : n + 1}
                          </span>
                          <span>{lesson.title}{done.has(`lesson:${lesson.id}`) && <span className="sr-only"> (done)</span>}</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </details>
              </>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}
