import { AlertCircle, Ear, ListChecks, Mic, Repeat } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useProgress } from '@/app/progress';
import { LacSays } from '@/design/Mascot';
import { PageHeader } from '@/design/ui';
import { dueCards, missedCards } from '@/engine/srs';

export function Practice() {
  const cards = useProgress((s) => s.cards);
  const [now] = useState(() => Date.now());
  const due = dueCards(cards, now).length;
  const missed = missedCards(cards).length;
  const items = [
    { to: '/practice/review', icon: Repeat, title: 'Flashcards', detail: due ? `${due} due now` : 'Spaced repetition' },
    { to: '/practice/quiz', icon: ListChecks, title: 'Quiz yourself', detail: 'Pick topics, length and difficulty' },
    { to: '/practice/mistakes', icon: AlertCircle, title: 'Mistakes review', detail: missed ? `${missed} to fix` : 'Nothing to fix yet' },
    { to: '/practice/quiz?mode=listening', icon: Ear, title: 'Listening test', detail: 'Hear it, pick the meaning' },
    { to: '/practice/speak', icon: Mic, title: 'Speaking test', detail: 'Record and compare your tones' },
  ];
  return (
    <>
      <title>Practice · VietLearn Pro</title>
      <PageHeader title="Practice">Five quiet minutes here keeps what you’ve learned from slipping away.</PageHeader>
      <LacSays mood={due || missed ? 'think' : 'hello'} vi="Luyện tập nào!">
        {due ? `${due} ${due === 1 ? 'card is' : 'cards are'} ready for you.` : missed ? 'Let’s fix a few slips.' : 'Let’s practise!'}
      </LacSays>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map(({ to, icon: Icon, title, detail }) => (
          <li key={title} className="lift rounded-2xl border border-line bg-card">
            <Link to={to} viewTransition className="flex min-h-24 items-center gap-4 p-5">
              <span className="lacquer-panel grid size-14 shrink-0 place-items-center rounded-2xl text-[#e3b65a]"><Icon aria-hidden="true" size={26} /></span>
              <span><span className="block font-display text-xl font-bold">{title}</span><span className="text-muted">{detail}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
