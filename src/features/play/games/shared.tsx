import { useCallback, useState, type ReactNode } from 'react';
import { award } from '@/app/progress';
import { LEXEMES, type Lexeme } from '@/content/deck';
import { Lac } from '@/design/Mascot';
import { Petals } from '@/design/Petals';
import { Button, ButtonLink, PageHeader } from '@/design/ui';
import { shuffle } from '@/engine/practice';

/** Everyday words with one meaning each, so no game has two right answers. */
export const COMMON: readonly Lexeme[] = LEXEMES.filter((l) => l.id.startsWith('v-'));
export const deal = (count: number, pool: readonly Lexeme[] = COMMON): Lexeme[] => shuffle(pool).slice(0, count);

export interface Result {
  /** 0 to 1, for XP. */
  score: number;
  message: ReactNode;
}
export interface GameProps {
  onFinish: (result: Result) => void;
}

/** Title, how to play, a fresh game each time, and the same kind ending for all. */
export function GameFrame({ id, title, how, children }: { id: string; title: string; how: string; children: (props: GameProps) => ReactNode }) {
  const [run, setRun] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const onFinish = useCallback((r: Result) => {
    setResult(r);
    void award('game', `game:${id}`, Math.max(3, Math.round(15 * Math.max(0, Math.min(1, r.score)))));
  }, [id]);
  const again = () => { setResult(null); setRun(run + 1); };
  return (
    <>
      <title>{`${title} · VietLearn Pro`}</title>
      <PageHeader title={title}>{how}</PageHeader>
      <div key={run}>{children({ onFinish })}</div>
      {result && (
        <section role="status" className="settle mt-6 max-w-xl rounded-2xl border border-leaf bg-card p-5">
          {result.score >= 0.8 && <Petals />}
          <div className="flex items-center gap-4">
            <Lac mood={result.score >= 0.6 ? 'cheer' : 'think'} className="w-20 shrink-0" />
            <p className="text-lg font-semibold">{result.message}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={again}>Play again</Button>
            <ButtonLink to="/play" variant="quiet">All games</ButtonLink>
          </div>
        </section>
      )}
    </>
  );
}

export const Tile = ({ state = 'idle', className = '', ...props }: React.ComponentProps<'button'> & { state?: 'idle' | 'picked' | 'right' | 'wrong' }) => (
  <button
    type="button"
    className={`min-h-14 rounded-xl border bg-card px-3 py-2 text-center transition ${
      { idle: 'border-control hover:border-lacquer', picked: 'border-lacquer ring-2 ring-lacquer', right: 'border-jade ring-2 ring-jade', wrong: 'nudge border-lacquer ring-2 ring-lacquer' }[state]
    } ${className}`}
    {...props}
  />
);
