import { useEffect, useState } from 'react';
import { answered } from '@/app/progress';
import type { Lexeme } from '@/content/deck';
import type { Dialect } from '@/content/types';
import { Button } from '@/design/ui';
import { VietnameseInput } from '@/design/VietnameseInput';
import { sameText } from '@/engine/quiz';
import { say } from '@/services/audio';
import { Answer, Panel } from './rounds';

/** Type the Vietnamese, with every mark. `heard` makes it a dictation. */
export function Typed({ items, dialect, heard = false, onFinish, after }: {
  items: readonly Lexeme[];
  dialect: Dialect;
  heard?: boolean;
  onFinish: (correct: number) => void;
  after: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const [correct, setCorrect] = useState(0);
  const item = items[index];

  useEffect(() => {
    if (heard && item) void say({ id: item.id, text: item[dialect], dialect });
  }, [heard, item, dialect]);

  if (!item) return <section className="settle"><h2 className="text-3xl">{correct} out of {items.length}</h2>{after}</section>;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (result !== null) {
      setIndex(index + 1);
      setText('');
      setResult(null);
      if (index + 1 === items.length) onFinish(correct);
      return;
    }
    if (!text.trim()) return;
    const right = sameText(text, item[dialect]);
    setResult(right);
    if (right) setCorrect(correct + 1);
    void answered(item.id, right);
  };

  return (
    <form onSubmit={submit} className="max-w-xl">
      <p className="mb-3 text-sm font-semibold text-muted">{index + 1} of {items.length}</p>
      <Panel>
        <span className="font-display text-2xl font-bold">{heard ? 'Type what you hear' : item.en}</span>
        {heard && <Button variant="onPanel" onClick={() => void say({ id: item.id, text: item[dialect], dialect })}>Hear it again</Button>}
      </Panel>
      <div className="mt-5"><VietnameseInput label="In Vietnamese" value={text} onChange={setText} disabled={result !== null} /></div>
      <div role="status">
        {result !== null && (
          <div className={`settle mt-4 rounded-xl border-l-4 bg-card p-4 ${result ? 'border-jade' : 'border-lacquer'}`}>
            <p className={`mb-1 font-semibold ${result ? 'text-jade' : 'text-lacquer'}`}>{result ? 'Yes, every mark in place.' : 'Not quite. It’s written like this:'}</p>
            <Answer item={item} dialect={dialect} />
          </div>
        )}
      </div>
      <Button type="submit" className="mt-4 w-full scroll-mb-28 sm:w-auto">{result === null ? 'Check' : index + 1 === items.length ? 'See how you did' : 'Next'}</Button>
    </form>
  );
}
