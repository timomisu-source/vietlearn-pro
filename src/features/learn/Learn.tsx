import { ArrowRight } from 'lucide-react';
import { useSettings } from '@/app/settings';
import { A0_LESSONS, LEVEL_PLANS } from '@/content/curriculum';
import { ButtonLink, PageHeader } from '@/design/ui';

export function Learn() {
  const startLevel = useSettings((s) => s.startLevel);
  return (
    <>
      <title>Learn · VietLearn Pro</title>
      <PageHeader title="Your path, north to south">
        Seven levels, each named for a stop on the way from Hà Nội to Cà Mau. Lessons are being written now, starting with A0.
      </PageHeader>
      <p className="mb-8 flex flex-wrap gap-3">
        <ButtonLink to="/practice">Practice and review</ButtonLink>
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
              <span lang="vi">{plan.stop}</span> · {plan.lessons} lessons planned{plan.level === startLevel && ' · You start here'}
            </p>
            <p className="mt-2 max-w-xl">{plan.canDo}</p>
            {plan.level === 'A0' && (
              <>
                <ButtonLink to="/learn/tones" className="mt-4">
                  Explore the six tones <ArrowRight aria-hidden="true" size={18} />
                </ButtonLink>
                <ButtonLink to="/learn/phrases" variant="quiet" className="ml-3 mt-4">First phrases</ButtonLink>
                <details className="mt-4 max-w-xl">
                  <summary className="min-h-11 cursor-pointer py-2 font-semibold text-lacquer">See the 12 lessons in A0</summary>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-6 text-muted">
                    {A0_LESSONS.map((title) => <li key={title}>{title}</li>)}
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
