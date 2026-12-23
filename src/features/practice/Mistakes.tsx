import { useState } from 'react';
import { award, useProgress } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { lexeme, LEXEMES } from '@/content/deck';
import { LacSays } from '@/design/Mascot';
import { Button, ButtonLink, PageHeader, Vi } from '@/design/ui';
import { buildQuiz } from '@/engine/quiz';
import { missedCards } from '@/engine/srs';
import { Quiz } from './Quiz';
import { toRound } from './rounds';

/** Everything answered wrong, until it has been answered right. */
export function Mistakes() {
  const dialect = useSettings((s) => s.dialect);
  const cards = useProgress((s) => s.cards);
  const missed = missedCards(cards).map((c) => lexeme(c.lexemeId)).filter((l) => l !== undefined);
  const [session, setSession] = useState<ReturnType<typeof buildQuiz> | null>(null);

  const start = () => {
    const ids = new Set(missed.slice(0, 10).map((l) => l.id));
    const pool = buildQuiz(LEXEMES, [...new Set(missed.map((l) => l.topic))], LEXEMES.length, 'medium', dialect);
    setSession(pool.filter((q) => ids.has(q.item.id)));
  };

  return (
    <>
      <title>Mistakes review · VietLearn Pro</title>
      <PageHeader title="Mistakes review">Words you’ve got wrong in quizzes, games or flashcards. Get one right and it leaves the list.</PageHeader>
      {session ? (
        <Quiz
          rounds={session.map((q) => toRound(q, dialect))}
          question="Choose one"
          onFinish={() => void award('game', 'mistakes', 10)}
          after={() => (
            <div className="mt-6 flex gap-3">
              <Button onClick={() => setSession(null)}>See what’s left</Button>
              <ButtonLink to="/practice" variant="quiet">Back to practice</ButtonLink>
            </div>
          )}
        />
      ) : missed.length === 0 ? (
        <LacSays mood="proud" vi="Không có lỗi!">No mistakes waiting. Anything you miss will show up here.</LacSays>
      ) : (
        <>
          <Button onClick={start}>Practise {Math.min(10, missed.length)} of them</Button>
          <ul className="mt-6 max-w-xl divide-y divide-line border-y border-line">
            {missed.map((l) => <li key={l.id} className="flex justify-between gap-4 py-3"><Vi className="font-display text-lg font-bold">{l[dialect]}</Vi><span className="text-right text-muted">{l.en}</span></li>)}
          </ul>
        </>
      )}
    </>
  );
}
