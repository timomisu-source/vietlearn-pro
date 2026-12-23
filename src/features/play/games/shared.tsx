import { say } from '@/services/audio';
import { LESSONS } from '@/content/lessons';
import { LEVELS } from '@/content/types';
import { SENTENCES } from '@/content/library';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { award } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { LEXEMES, nearLevel, type Lexeme } from '@/content/deck';
import { Lac } from '@/design/Mascot';
import { Petals } from '@/design/Petals';
import { Button, ButtonLink, PageHeader } from '@/design/ui';
import { shuffle } from '@/engine/practice';
import { cue } from '@/services/sfx';

/** Everyday words with one meaning each, so no game has two right answers. */
export const COMMON: readonly Lexeme[] = LEXEMES.filter((l) => l.id.startsWith('v-'));
/** Words for a game: everyday ones for beginners, lesson words near the chosen level after that. */
export function levelPool(): readonly Lexeme[] {
  const level = useSettings.getState().startLevel;
  if (level === 'A0' || level === 'A1') return COMMON;
  return LEXEMES.filter((l) => l.level && nearLevel(l, level));
}
export const deal = (count: number, pool: readonly Lexeme[] = levelPool()): Lexeme[] => shuffle(pool).slice(0, count);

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
    cue(r.score >= 0.6 ? 'win' : 'chime');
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

export function Tile({ state = 'idle', className = '', ...props }: React.ComponentProps<'button'> & { state?: 'idle' | 'picked' | 'right' | 'wrong' }) {
  useEffect(() => {
    if (state === 'right' || state === 'wrong') cue(state);
  }, [state]);
  return (
    <button
      type="button"
      className={`min-h-14 min-w-0 rounded-xl border bg-card px-2 py-2 text-center [overflow-wrap:anywhere] transition ${
        { idle: 'border-control hover:border-lacquer', picked: 'border-lacquer ring-2 ring-lacquer', right: 'border-jade ring-2 ring-jade', wrong: 'nudge border-lacquer ring-2 ring-lacquer' }[state]
      } ${className}`}
      {...props}
    />
  );
}

/** Beginners get the graded sentences; from B1 on, sentences from lessons near the learner's level. */
export function sentencePool(): readonly { id: string; en: string; parts: readonly { vi: string; en: string }[]; also?: readonly string[] }[] {
  const level = useSettings.getState().startLevel;
  if (level === 'A0' || level === 'A1' || level === 'A2') return SENTENCES;
  const near = LEVELS.indexOf(level);
  return LESSONS.filter((l) => Math.abs(LEVELS.indexOf(l.level) - near) <= 1)
    .flatMap((l) => l.builds.map((b) => ({ id: b.id, en: b.en, parts: b.parts.map((vi) => ({ vi, en: '' })), also: b.also })));
}


/** A button that says a line, from our recording or the device's voice. */
export function Hear({ id, text, label = text }: { id: string; text: string; label?: string }) {
  const dialect = useSettings((s) => s.dialect);
  return <Button variant="quiet" className="mt-2" aria-label={`Hear ${label}`} onClick={() => void say({ id, text, dialect })}>🔊 {label}</Button>;
}
