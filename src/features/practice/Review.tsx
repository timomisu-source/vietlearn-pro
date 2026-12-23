import { useEffect, useRef, useState } from 'react';
import { grade, learn, useProgress } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { lexeme, LEXEMES } from '@/content/deck';
import { Lac, LacSays } from '@/design/Mascot';
import { Speak } from '@/design/Speak';
import { Button, ButtonLink, PageHeader, Vi } from '@/design/ui';
import { dueCards, mastery, schedule, type Grade } from '@/engine/srs';
import { say } from '@/services/audio';

const GRADES: readonly { id: Grade; label: string; key: string }[] = [
  { id: 'again', label: 'Forgot', key: '1' },
  { id: 'hard', label: 'Hard', key: '2' },
  { id: 'good', label: 'Good', key: '3' },
  { id: 'easy', label: 'Easy', key: '4' },
];

const gap = (ms: number) => (ms < 3_600_000 ? '10 min' : ms < 2 * 86_400_000 ? '1 day' : `${Math.round(ms / 86_400_000)} days`);

/** Flashcards that come back just before you’d forget them. */
export function Review() {
  const cards = useProgress((s) => s.cards);
  const dialect = useSettings((s) => s.dialect);
  const [shown, setShown] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const panel = useRef<HTMLElement>(null);
  const moved = useRef(false);
  const due = dueCards(cards, now).filter((c) => lexeme(c.lexemeId));
  const card = due[0];
  const item = card && lexeme(card.lexemeId);
  const count = (kind: ReturnType<typeof mastery>) => cards.filter((c) => mastery(c) === kind).length;

  const flip = () => {
    moved.current = true;
    setShown(true);
    if (item) void say({ id: item.id, text: item[dialect], dialect });
  };
  const answer = (how: Grade) => {
    if (!card || !shown) return;
    setShown(false);
    setNow(Date.now());
    void grade(card, how);
  };
  const addNew = () => {
    const known = new Set(cards.map((c) => c.lexemeId));
    const level = useSettings.getState().startLevel;
    // Past the first level, new cards start with the learner's own lesson words.
    const fresh = LEXEMES.filter((l) => !known.has(l.id));
    if (level !== 'A0') fresh.sort((a, b) => Number(b.level === level) - Number(a.level === level));
    void learn(fresh.slice(0, 10).map((l) => l.id)).then(() => setNow(Date.now()));
  };

  // The buttons swap on every step, so keep focus on whichever is now the main one.
  useEffect(() => {
    if (moved.current) panel.current?.querySelector<HTMLButtonElement>('[data-next]')?.focus();
  }, [shown, card?.lexemeId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const g = GRADES.find((x) => x.key === e.key);
      if (g) answer(g.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      <title>Flashcards · VietLearn Pro</title>
      <PageHeader title="Flashcards">Say the Vietnamese to yourself, turn the card, then be honest. Easy words come back later; hard ones come back soon.</PageHeader>
      <p className="mb-6 text-sm font-semibold text-muted">{cards.length} in your deck · {due.length} due now · {count('learning')} learning · {count('mastered')} mastered</p>
      {card && item ? (
        <section ref={panel} className="max-w-md" aria-live="polite">
          <div key={card.lexemeId + String(shown)} className="flip-in lacquer-panel grid min-h-64 place-items-center rounded-3xl p-8 text-center">
            {shown ? (
              <div>
                <Vi className="block font-display text-4xl font-bold">{item[dialect]}</Vi>
                <p className="mt-2 text-lg">{item.en}</p>
                <div className="mt-4 flex justify-center"><Speak line={{ id: item.id, text: item[dialect], dialect }} slow tone="panel" /></div>
              </div>
            ) : (
              <p className="font-display text-3xl font-bold">{item.en}</p>
            )}
          </div>
          {shown ? (
            <div role="group" aria-label="How well did you remember it?" className="mt-4 grid grid-cols-4 gap-2">
              {GRADES.map((g) => (
                <Button key={g.id} data-next={g.id === 'good' ? true : undefined} variant={g.id === 'good' ? 'primary' : 'quiet'} className="flex-col !gap-0 !px-1" onClick={() => answer(g.id)}>
                  {g.label}
                  <span className="text-xs font-normal">{gap(schedule(card, g.id, now).dueAt - now)}</span>
                </Button>
              ))}
            </div>
          ) : (
            <Button data-next className="mt-4 w-full" onClick={flip}>Turn the card</Button>
          )}
        </section>
      ) : (
        <section className="max-w-xl">
          {cards.length === 0 ? (
            <LacSays mood="hello" vi="Bắt đầu nhé!">Your deck is empty. Start with ten words, or collect them as you read, play and explore.</LacSays>
          ) : (
            <LacSays mood="proud" vi="Giỏi lắm!">Nothing is due. Your words are resting until it’s the right time.</LacSays>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={addNew}>Add 10 new words</Button>
            <ButtonLink to="/practice" variant="quiet">Back to practice</ButtonLink>
          </div>
          {cards.length > 0 && <Lac mood="sleepy" className="mt-6 hidden w-16" />}
        </section>
      )}
    </>
  );
}
