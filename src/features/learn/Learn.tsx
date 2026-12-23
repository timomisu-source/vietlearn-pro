import { ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import { Link } from 'react-router';
import { useSettings } from '@/app/settings';
import { useProgress } from '@/app/progress';
import { LEVEL_PLANS } from '@/content/curriculum';
import { LESSONS, PASS_XP, testAfter, type Lesson } from '@/content/lessons';
import { ButtonLink, PageHeader } from '@/design/ui';

export function Learn() {
  const startLevel = useSettings((s) => s.startLevel);
  const activities = useProgress((s) => s.activities);
  const done = new Set(activities.map((a) => a.refId));
  const passed = new Set(activities.filter((a) => a.refId.startsWith('test:') && a.xp >= PASS_XP).map((a) => a.refId));
  const open = LESSONS.filter((l) => !done.has(`lesson:${l.id}`));
  const next = open.find((l) => l.level === startLevel) ?? open[0];

  return (
    <>
      <title>Learn · VietLearn Pro</title>
      <PageHeader title="Your path, north to south">
        Seven levels, each named for a stop on the way from Hà Nội to Cà Mau. A0 and A1 are ready now; the other levels are being written one at a time.
      </PageHeader>
      <p className="mb-8 flex flex-wrap gap-3">
        {next && <ButtonLink to={`/learn/${next.id}`}>{done.size === 0 ? 'Start lesson 1' : `Continue: ${next.title}`}</ButtonLink>}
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
              <span lang="vi">{plan.stop}</span> · {plan.lessons} lesson parts{!LESSONS.some((l) => l.level === plan.level) && ' planned'}{plan.level === startLevel && ' · You start here'}
            </p>
            <p className="mt-2 max-w-xl">{plan.canDo}</p>
            {plan.level === 'A0' && (
              <>
                <ButtonLink to="/learn/tones" className="mt-4">
                  Explore the six tones <ArrowRight aria-hidden="true" size={18} />
                </ButtonLink>
                <ButtonLink to="/learn/phrases" variant="quiet" className="ml-3 mt-4">First phrases</ButtonLink>
              </>
            )}
            <LevelLessons level={plan.level} done={done} passed={passed} next={next} />
          </li>
        ))}
      </ol>
    </>
  );
}

function LevelLessons({ level, done, passed, next }: { level: string; done: ReadonlySet<string>; passed: ReadonlySet<string>; next: Lesson | undefined }) {
  const lessons = LESSONS.filter((l) => l.level === level);
  if (lessons.length === 0) return null;
  return (
    <details className="mt-4 max-w-xl" open={next?.level === level}>
      <summary className="min-h-11 cursor-pointer py-2 font-semibold text-lacquer">
        All {lessons.length} lessons in {level} · {lessons.filter((l) => done.has(`lesson:${l.id}`)).length} done
      </summary>
      <ol className="mt-2 divide-y divide-line">
        {lessons.map((lesson, n) => {
          const test = testAfter(lesson);
          const ok = test && passed.has(`test:${test.id}`);
          return (
          <li key={lesson.id} className="divide-y divide-line">
            <Link to={`/learn/${lesson.id}`} viewTransition className="flex min-h-12 items-center gap-3 py-2">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${done.has(`lesson:${lesson.id}`) ? 'border-jade text-jade' : lesson === next ? 'border-lacquer text-lacquer' : 'border-line text-muted'}`}>
                {done.has(`lesson:${lesson.id}`) ? <Check aria-hidden="true" size={16} /> : n + 1}
              </span>
              <span>{lesson.title}{done.has(`lesson:${lesson.id}`) && <span className="sr-only"> (done)</span>}</span>
            </Link>
            {test && (
              <Link to={`/test/${test.id}`} viewTransition className="flex min-h-12 items-center gap-3 py-2 font-semibold">
                <span className={`grid size-8 shrink-0 place-items-center rounded-lg border-2 ${ok ? 'border-jade text-jade' : 'border-gold text-gold'}`}>
                  {ok ? <Check aria-hidden="true" size={16} /> : <ClipboardCheck aria-hidden="true" size={16} />}
                </span>
                <span>Test: lessons {n - 3} to {n + 1}{ok && <span className="sr-only"> (passed)</span>}</span>
              </Link>
            )}
          </li>
          );
        })}
      </ol>
    </details>
  );
}
