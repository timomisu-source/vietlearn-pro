import { ArrowRight, Check, Flame } from 'lucide-react';
import { Link } from 'react-router';
import { useProgress } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { LESSONS } from '@/content/lessons';
import { PROVERBS, STORIES, TET_DAYS } from '@/content/library';
import { LacSays } from '@/design/Mascot';
import { Speak } from '@/design/Speak';
import { Vi } from '@/design/ui';
import { dailyPick, daysBetween, questsFor } from '@/engine/practice';
import { monthProgress } from '@/engine/rewards';
import { dueCards } from '@/engine/srs';
import { activeDays, localDay, previousDay, rankFor, streakLength } from '@/engine/progress';
import { JourneyMap } from './JourneyMap';
import { LanternMenu } from './LanternMenu';

/** Vietnamese greets by the clock less than English does, so “Xin chào” covers most of the day. */
const greetingAt = (hour: number) => (hour >= 4 && hour < 11 ? 'Chào buổi sáng!' : hour >= 18 ? 'Chào buổi tối!' : 'Xin chào!');

export function Home() {
  const activities = useProgress((s) => s.activities);
  const status = useProgress((s) => s.status);
  const { dialect, startLevel, dailyMinutes, reason } = useSettings();
  const cards = useProgress((s) => s.cards);
  const now = new Date();
  const today = localDay(now);
  const xp = activities.reduce((sum, a) => sum + a.xp, 0);
  const days = activeDays(activities);
  const streak = streakLength(days, today);
  const { rank, next } = rankFor(xp);
  const quests = questsFor(activities, today);
  const read = new Set(activities.map((a) => a.refId));
  const story = STORIES.find((s) => !read.has(`story:${s.id}`)) ?? dailyPick(STORIES, today);
  const proverb = dailyPick(PROVERBS, today);
  const tet = TET_DAYS.find((t) => t.date >= today);
  const daysToTet = tet ? daysBetween(today, tet.date) : null;

  const lessonDone = activities.some((a) => a.day === today && a.kind === 'lesson' && a.refId.startsWith('lesson:'));
  const unfinished = LESSONS.filter((l) => !read.has(`lesson:${l.id}`));
  const lesson = unfinished.find((l) => l.level === startLevel) ?? unfinished[0];
  const steps = [
    lesson || lessonDone
      ? { done: lessonDone, to: lesson ? `/learn/${lesson.id}` : '/learn', title: 'Take one lesson', detail: lesson?.title ?? 'Every lesson so far is done' }
      : { done: quests.voice, to: '/learn/phrases', title: 'Learn a set of phrases', detail: 'Listen, then test yourself' },
    { done: quests.ear, to: '/play/tone-sniper', title: 'Play one Tone Sniper', detail: 'Ten words, about a minute' },
    { done: quests.culture, to: `/explore/${story?.id ?? ''}`, title: 'Read a story', detail: story?.title ?? '' },
  ];
  // Travellers get what they need on the ground first.
  if (reason === 'travel' && lesson) steps.unshift({ done: quests.voice, to: '/learn/phrases', title: 'Learn travel phrases', detail: 'What you need on the ground' });
  // A longer daily goal adds more to today's list.
  if (dailyMinutes >= 10) steps.push({ done: activities.some((a) => a.day === today && a.kind === 'roleplay'), to: '/talk', title: 'Have a conversation', detail: 'Choose your replies out loud' });
  if (dailyMinutes >= 20) {
    steps.push({ done: activities.filter((a) => a.day === today && a.kind === 'review').length >= 10, to: '/practice/review', title: 'Review ten flashcards', detail: 'Keep old words fresh' });
    steps.push({ done: activities.some((a) => a.day === today && /^(read|episode):/.test(a.refId)), to: '/read', title: 'Read or listen', detail: 'One passage or episode' });
  }
  const finished = steps.every((step) => step.done);
  const nextStep = steps.find((step) => !step.done);
  const due = dueCards(cards, now.getTime()).length;
  const month = monthProgress(activities, today);
  const lac = finished
    ? { mood: 'proud' as const, vi: 'Giỏi quá!', en: 'Today’s done. I’m proud of you.' }
    : days.has(today)
      ? { mood: 'cheer' as const, vi: 'Cố lên!', en: 'Good start. One more?' }
      : streak
        ? { mood: 'sleepy' as const, vi: 'Học đi nào!', en: `Your ${streak}-day streak is waiting for today.` }
        : { mood: 'hello' as const, vi: 'Chào bạn!', en: 'I’m Lạc. Five minutes together?' };

  return (
    <>
      <title>VietLearn Pro</title>
      <LanternMenu greeting={greetingAt(now.getHours())} />

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <LacSays mood={lac.mood} vi={lac.vi}>{lac.en}</LacSays>
        <p className="flex flex-wrap gap-3">
          {due > 0 && <Link to="/practice/review" viewTransition className="rounded-full border border-lacquer px-4 py-2.5 font-semibold text-lacquer">{due} flashcards due</Link>}
          <Link to="/badges" viewTransition className="rounded-full border border-control px-4 py-2.5 font-semibold">Badges · {month.days}/{month.goal} days this month</Link>
        </p>
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-2">
        <section aria-labelledby="today-heading">
          <h2 id="today-heading" className="text-2xl">{finished ? 'That’s today done' : `Today, in ${dailyMinutes} minutes`}</h2>
          {finished && <p className="mt-1 text-muted">Come back tomorrow, or keep going if you’re enjoying it.</p>}
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {steps.map((step) => (
              <li key={step.title}>
                <Link to={step.to} viewTransition className="group flex items-center gap-4 py-4">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full border-2 ${step.done ? 'border-jade text-jade' : step === nextStep ? 'border-lacquer text-lacquer' : 'border-line text-muted'}`}>
                    {step.done ? <Check aria-hidden="true" size={18} /> : <ArrowRight aria-hidden="true" size={18} className="transition group-hover:translate-x-0.5" />}
                  </span>
                  <span>
                    <span className="block font-semibold">{step.title}{step.done && <span className="sr-only"> (done today)</span>}</span>
                    <span className="block text-sm text-muted">{step.detail}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="progress-heading">
          <h2 id="progress-heading" className="text-2xl">Your progress</h2>
          {status === 'loading' ? (
            <p className="mt-4 text-muted">Loading your progress…</p>
          ) : (
            <>
              <Week days={days} today={today} streak={streak} />
              <div className="mt-6 flex items-end justify-between gap-4">
                <p><Vi className="font-display text-xl font-bold">{rank.name}</Vi> <span className="text-muted">{rank.gloss}</span></p>
                <p className="font-semibold text-gold">{xp} XP</p>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-line">
                <div className="grow h-full rounded-full bg-leaf" style={{ width: `${next ? ((xp - rank.from) / (next.from - rank.from)) * 100 : 100}%` }} />
              </div>
              <p className="mt-2 text-sm text-muted">{next ? <>{next.from - xp} XP to <Vi>{next.name}</Vi>, {next.gloss.toLowerCase()}</> : 'You’ve reached the highest rank.'}</p>
            </>
          )}
        </section>

        <section aria-label="Proverb of the day" className="flex flex-col justify-center gap-8">
          {proverb && (
            <figure>
              <blockquote lang="vi" className="font-display text-2xl font-bold">{proverb.text}</blockquote>
              <figcaption className="mt-2">{proverb.literal} <span className="block text-muted">{proverb.meaning}</span></figcaption>
              <div className="mt-4"><Speak line={{ id: `proverb-${proverb.id}`, text: proverb.text, dialect }} slow /></div>
            </figure>
          )}
          {tet && daysToTet !== null && (
            <Link to="/explore/tet" viewTransition className="lift flex items-center gap-5 rounded-2xl border border-line bg-card p-5">
              <span className="font-display text-5xl font-bold text-lacquer">{daysToTet}</span>
              <span>
                <span className="block font-semibold">{daysToTet === 0 ? <>It’s <Vi>Tết</Vi> today!</> : <>{daysToTet === 1 ? 'day' : 'days'} until <Vi>Tết</Vi></>}</span>
                <span className="text-sm text-muted">The Year of the {tet.animal} begins. Read how it’s celebrated.</span>
              </span>
            </Link>
          )}
        </section>

        <section aria-labelledby="journey-heading">
          <h2 id="journey-heading" className="mb-4 text-2xl">Your journey</h2>
          <JourneyMap current={startLevel} />
        </section>
      </div>
    </>
  );
}

/** The last seven days as lamps: lit when you practised. */
function Week({ days, today, streak }: { days: ReadonlySet<string>; today: string; streak: number }) {
  const week = [today];
  while (week.length < 7) week.unshift(previousDay(week[0] ?? today));
  const label = (day: string) => new Date(`${day}T12:00:00`).toLocaleDateString('en', { weekday: 'narrow' });
  return (
    <div className="mt-4">
      <p className="flex items-center gap-2 font-semibold">
        <Flame aria-hidden="true" size={20} className={streak ? 'text-lacquer' : 'text-muted'} />
        {streak ? `${streak} ${streak === 1 ? 'day' : 'days'} in a row` : 'Your streak starts with your first round'}
      </p>
      <ol aria-hidden="true" className="mt-3 grid max-w-sm grid-cols-7 gap-2 text-center text-sm">
        {week.map((day) => (
          <li key={day} className={day === today ? 'font-bold' : 'text-muted'}>
            <span className={`mx-auto mb-1 block h-9 w-7 rounded-[45%] border-2 transition-colors ${days.has(day) ? 'border-leaf bg-[radial-gradient(circle,#fff0b8,#f7c95a_60%,#c8962e)]' : day === today ? 'border-lacquer' : 'border-line'}`} />
            {label(day)}
          </li>
        ))}
      </ol>
    </div>
  );
}
