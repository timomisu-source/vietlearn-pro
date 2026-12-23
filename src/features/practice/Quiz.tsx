import { cue } from '@/services/sfx';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { answered } from '@/app/progress';
import { Lac } from '@/design/Mascot';
import { Petals } from '@/design/Petals';
import { Teacher } from '@/design/Teacher';
import { Button } from '@/design/ui';

export interface Round {
  /** What the learner reads or hears. */
  prompt: ReactNode;
  /** Plays by itself when the round opens. */
  play?: () => void;
  options: readonly { id: string; label: ReactNode }[];
  answer: string;
  /** The flashcard this question is about, if any. */
  itemId?: string;
  /** Shown after answering. Gets the chosen option, so feedback can be about that mistake. */
  explain: (chosen: string) => ReactNode;
}

export interface Miss {
  answer: string;
  chosen: string;
}

interface Props {
  rounds: readonly Round[];
  question: string;
  onFinish: (correct: number) => void;
  /** Buttons and notes under the score. */
  after: (misses: readonly Miss[]) => ReactNode;
  /** Replaces the score, where a score would be out of place. */
  ending?: string;
}

/** One question at a time, feedback straight away, answers on keys 1 to 6. */
export function Quiz({ rounds, question, onFinish, after, ending }: Props) {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [misses, setMisses] = useState<Miss[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const round = rounds[index];
  const done = index >= rounds.length;
  const correct = rounds.length - misses.length;

  const autoplay = round?.play;
  useEffect(() => autoplay?.(), [autoplay]);
  useEffect(() => {
    if (chosen) next.current?.focus();
  }, [chosen]);
  useEffect(() => {
    if (done) heading.current?.focus();
    else if (index > 0) group.current?.focus();
  }, [done, index]);

  const choose = (id: string) => {
    if (chosen || !round) return;
    setChosen(id);
    cue(id === round.answer ? 'right' : 'wrong');
    if (round.itemId) void answered(round.itemId, id === round.answer);
    if (id !== round.answer) setMisses([...misses, { answer: round.answer, chosen: id }]);
  };
  const advance = () => {
    setChosen(null);
    setIndex(index + 1);
    if (index + 1 === rounds.length) onFinish(correct);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const option = round?.options[Number(event.key) - 1];
      if (option) choose(option.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!round) {
    const good = !ending && correct / rounds.length >= 0.8;
    return (
      <section className="settle max-w-xl">
        {good && <Petals />}
        {!ending && <Lac mood={good ? 'cheer' : 'think'} className="mb-3 w-24" />}
        <h2 ref={heading} tabIndex={-1} className="text-3xl outline-none">{ending ?? `${correct} out of ${rounds.length}`}</h2>
        {!ending && <p className="mt-2 text-lg">{good ? 'Lạc is impressed. You’ve really got this.' : 'Every round teaches you something. Lạc says: go again.'}</p>}
        {after(misses)}
      </section>
    );
  }

  const right = chosen === round.answer;
  return (
    <section className="max-w-xl">
      {rounds.length > 1 && <p className="text-sm font-semibold text-muted">{index + 1} of {rounds.length}</p>}
      <div aria-hidden="true" className={rounds.length > 1 ? 'mt-2 flex gap-1' : 'hidden'}>
        {rounds.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i < index ? 'bg-leaf' : i === index ? 'bg-lacquer' : 'bg-line'}`} />)}
      </div>
      <div key={index} className="settle mt-6">
        {round.prompt}
        <div ref={group} tabIndex={-1} role="group" aria-label={question} className="mt-6 grid gap-3 outline-none">
          <p className="font-semibold" aria-hidden="true">{question}</p>
          {round.options.map((option, i) => {
            const state = !chosen ? 'border-control hover:border-lacquer' : option.id === round.answer ? 'border-jade ring-2 ring-jade' : option.id === chosen ? 'nudge border-lacquer ring-2 ring-lacquer' : 'border-line';
            return (
              <button
                key={option.id}
                type="button"
                aria-disabled={chosen !== null}
                onClick={() => choose(option.id)}
                className={`flex min-h-14 items-center gap-4 rounded-xl border bg-card px-4 py-2.5 text-left transition ${state}`}
              >
                <kbd className="hidden w-5 text-center font-sans text-sm text-muted md:block" aria-hidden="true">{i + 1}</kbd>
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
      <div role="status">
        {chosen && (
          <div className={`settle mt-5 rounded-xl border-l-4 bg-card p-4 ${right ? 'border-jade' : 'border-lacquer'}`}>
            <Teacher say={right ? 'right' : 'wrong'} turn={index} mood={right ? 'cheer' : 'think'} />
            <p className={`font-semibold ${right ? 'text-jade' : 'text-lacquer'}`}>{right ? 'Yes, that’s it.' : 'Not this time.'}</p>
            {!right && (
              <dl className="my-2 grid gap-2">
                <div className="flex flex-wrap items-center gap-2"><dt className="font-semibold text-lacquer">✗ You chose</dt><dd className="flex items-center gap-2 line-through">{round.options.find((o) => o.id === chosen)?.label}</dd></div>
                <div className="flex flex-wrap items-center gap-2"><dt className="font-semibold text-jade">✓ Right answer</dt><dd className="flex items-center gap-2">{round.options.find((o) => o.id === round.answer)?.label}</dd></div>
              </dl>
            )}
            <div className="mt-1">{round.explain(chosen)}</div>
          </div>
        )}
      </div>
      {chosen && <Button ref={next} className="mt-4 w-full scroll-mb-28 sm:w-auto" onClick={advance}>{index + 1 === rounds.length ? (ending ? 'Finish' : 'See how you did') : 'Next'}</Button>}
    </section>
  );
}
