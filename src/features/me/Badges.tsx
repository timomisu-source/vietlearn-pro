import { useProgress } from '@/app/progress';
import { LacSays } from '@/design/Mascot';
import { PageHeader, Vi } from '@/design/ui';
import { BADGES, monthProgress } from '@/engine/rewards';
import { localDay } from '@/engine/progress';

export function Badges() {
  const activities = useProgress((s) => s.activities);
  const cards = useProgress((s) => s.cards);
  const month = monthProgress(activities, localDay(new Date()));
  const earned = BADGES.filter((b) => b.count(activities, cards) >= b.goal).length;
  return (
    <>
      <title>Badges · VietLearn Pro</title>
      <PageHeader title="Badges and goals">{earned} of {BADGES.length} earned. None of them can be taken away.</PageHeader>
      <LacSays mood={month.days >= month.goal ? 'cheer' : 'hello'} vi={month.days >= month.goal ? 'Tuyệt vời!' : 'Cố lên!'}>
        This month: {month.days} of {month.goal} practice days.
      </LacSays>
      <div role="progressbar" aria-label="Monthly goal" aria-valuenow={month.days} aria-valuemin={0} aria-valuemax={month.goal} className="mt-3 h-3 max-w-xl overflow-hidden rounded-full bg-line">
        <div className="grow h-full rounded-full bg-leaf" style={{ width: `${Math.min(100, (month.days / month.goal) * 100)}%` }} />
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BADGES.map((badge) => {
          const count = Math.min(badge.goal, badge.count(activities, cards));
          const got = count >= badge.goal;
          return (
            <li key={badge.id} className={`flex items-center gap-4 rounded-2xl border p-4 ${got ? 'border-leaf bg-card' : 'border-line'}`}>
              <span aria-hidden="true" className={`grid size-14 shrink-0 place-items-center rounded-full border-4 font-display text-2xl font-bold ${got ? 'border-[#c8962e] bg-[#a3212b] text-[#ffe39a]' : 'border-line text-muted'}`}>{badge.name[0]}</span>
              <span>
                <Vi className="block font-display text-lg font-bold">{badge.name}</Vi>
                <span className="block text-sm text-muted">{badge.gloss} · {badge.need}</span>
                <span className="text-sm font-semibold text-gold">{got ? 'Earned' : `${count} of ${badge.goal}`}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
