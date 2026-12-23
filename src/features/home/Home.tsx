import { ArrowRight } from 'lucide-react';
import { useProgress } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { TONE_INFO } from '@/content/tones';
import { ToneContour } from '@/design/ToneContour';
import { ButtonLink, Vi } from '@/design/ui';
import { activeDays, localDay, rankFor, streakLength } from '@/engine/progress';
import { JourneyMap } from './JourneyMap';

export function Home() {
  const activities = useProgress((s) => s.activities);
  const status = useProgress((s) => s.status);
  const { dialect, startLevel } = useSettings();
  const xp = activities.reduce((sum, a) => sum + a.xp, 0);
  const streak = streakLength(activeDays(activities), localDay(new Date()));
  const { rank, next } = rankFor(xp);

  return (
    <>
      <title>VietLearn Pro</title>
      <section className="lacquer-panel settle overflow-hidden rounded-3xl px-6 py-8 sm:px-10 sm:py-11">
        <h1 className="max-w-lg text-4xl sm:text-5xl"><Vi>Xin chào!</Vi> Let’s find your voice.</h1>
        <p className="mt-4 max-w-md text-lg">Start with the six tones. Once you can hear them, every word gets easier.</p>
        <ButtonLink to="/learn/tones" variant="onPanel" className="mt-7">
          Hear the tones <ArrowRight aria-hidden="true" size={18} />
        </ButtonLink>
        <div aria-hidden="true" className="mt-9 grid grid-cols-6 gap-2 text-[#e3b65a] sm:gap-6">
          {TONE_INFO.map((tone) => (
            <div key={tone.id} className="text-center">
              <ToneContour contour={tone.contour[dialect]} playKey={1} className="w-full" />
              <span lang="vi" className="font-display text-lg text-[#faf4e6] sm:text-2xl">{tone.example}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <section aria-labelledby="progress-heading">
          <h2 id="progress-heading" className="text-2xl">Your progress</h2>
          {status === 'loading' ? (
            <p className="mt-4 text-muted">Loading your progress…</p>
          ) : (
            <dl className="mt-4 divide-y divide-line border-y border-line">
              <Row label="Rank" detail={rank.gloss}><Vi>{rank.name}</Vi></Row>
              <Row label="Experience" detail={next ? `${next.from - xp} XP to ${next.name}` : 'Highest rank reached'}>{xp} XP</Row>
              <Row label="Streak" detail={streak ? 'Keep it going today' : 'Starts with your first lesson'}>
                {streak} {streak === 1 ? 'day' : 'days'}
              </Row>
            </dl>
          )}
          <figure className="mt-8">
            <blockquote lang="vi" className="font-display text-xl">Đi một ngày đàng, học một sàng khôn.</blockquote>
            <figcaption className="mt-1 text-muted">Travel for one day, come home with a basketful of wisdom. A proverb.</figcaption>
          </figure>
        </section>
        <section aria-labelledby="journey-heading">
          <h2 id="journey-heading" className="mb-4 text-2xl">Your journey</h2>
          <JourneyMap current={startLevel} />
        </section>
      </div>
    </>
  );
}

function Row({ label, detail, children }: { label: string; detail: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <dt>
        <span className="block font-semibold">{label}</span>
        <span className="text-sm text-muted">{detail}</span>
      </dt>
      <dd className="text-right font-display text-xl font-bold text-gold">{children}</dd>
    </div>
  );
}
