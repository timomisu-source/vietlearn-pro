import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { award } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { DECK_TOPICS, LEXEMES, nearLevel } from '@/content/deck';
import { Button, ButtonLink, Choices, PageHeader } from '@/design/ui';
import { buildQuiz, LENGTHS, type Difficulty, type Question } from '@/engine/quiz';
import { Quiz } from './Quiz';
import { toRound } from './rounds';
import { Typed } from './Typed';

const LEVEL_OPTIONS = [
  { value: 'easy', label: 'Easy', detail: 'See Vietnamese, pick from three' },
  { value: 'medium', label: 'Medium', detail: 'See English, pick from four look-alikes' },
  { value: 'hard', label: 'Hard', detail: 'Type the Vietnamese with every mark' },
  { value: 'listening', label: 'Listening test', detail: 'Hear it, pick the meaning' },
] as const;

export function QuizBuilder() {
  const dialect = useSettings((s) => s.dialect);
  const [params] = useSearchParams();
  const [topics, setTopics] = useState<string[]>(['food', 'people', 'verbs']);
  const [length, setLength] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<Difficulty>(params.get('mode') === 'listening' ? 'listening' : 'easy');
  const [quiz, setQuiz] = useState<{ id: number; questions: Question[] } | null>(null);

  const start = () => setQuiz({ id: Date.now(), questions: buildQuiz(LEXEMES.filter((l) => nearLevel(l, useSettings.getState().startLevel)), topics, length, difficulty, dialect) });
  const finish = (correct: number) => {
    const total = quiz?.questions.length ?? 1;
    void award('game', `quiz:${difficulty}:${length}`, Math.round((15 * correct) / total));
  };
  const done = (
    <div className="mt-6 flex flex-wrap gap-3">
      <Button onClick={start}>Another like this</Button>
      <Button variant="quiet" onClick={() => setQuiz(null)}>Change the quiz</Button>
      <ButtonLink to="/practice" variant="quiet">Back to practice</ButtonLink>
    </div>
  );

  return (
    <>
      <title>Quiz yourself · VietLearn Pro</title>
      <PageHeader title="Quiz yourself">Choose what to be tested on, how long for, and how hard.</PageHeader>
      {quiz ? (
        difficulty === 'hard' ? (
          <Typed key={quiz.id} items={quiz.questions.map((q) => q.item)} dialect={dialect} onFinish={finish} after={done} />
        ) : (
          <Quiz key={quiz.id} rounds={quiz.questions.map((q) => toRound(q, dialect))} question="Choose one" onFinish={finish} after={() => done} />
        )
      ) : (
        <form className="max-w-2xl space-y-8" onSubmit={(e) => { e.preventDefault(); start(); }}>
          <fieldset>
            <legend className="mb-3 font-semibold">Topics</legend>
            <div className="flex flex-wrap gap-2">
              {DECK_TOPICS.map((t) => (
                <label key={t.id} className="flex min-h-11 items-center gap-2 rounded-full border border-control bg-card px-4 has-checked:border-lacquer has-checked:ring-1 has-checked:ring-lacquer">
                  <input type="checkbox" className="size-4 accent-lacquer" checked={topics.includes(t.id)}
                    onChange={(e) => setTopics(e.target.checked ? [...topics, t.id] : topics.filter((x) => x !== t.id))} />
                  {t.title}
                </label>
              ))}
            </div>
          </fieldset>
          <Choices legend="Length" name="length" columns value={length} onChange={setLength} options={LENGTHS.map((n) => ({ value: n, label: `${n} questions` }))} />
          <Choices legend="Difficulty" name="difficulty" value={difficulty} onChange={setDifficulty} options={LEVEL_OPTIONS} />
          <Button type="submit" disabled={topics.length === 0} className="w-full sm:w-auto">Start the quiz</Button>
        </form>
      )}
    </>
  );
}
