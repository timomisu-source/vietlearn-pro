/** Spaced repetition: a small SM-2. Each answer decides when the word comes back. */
import type { SrsCard } from './progress';

export type Grade = 'again' | 'hard' | 'good' | 'easy';
export const DAY_MS = 86_400_000;
/** A missed card comes back in the same sitting. */
export const RELEARN_MS = 10 * 60_000;

export function newCard(lexemeId: string, now: number): SrsCard {
  return { lexemeId, ease: 2.5, intervalDays: 0, reps: 0, lapses: 0, dueAt: now };
}

const nextInterval = (card: SrsCard, grade: Exclude<Grade, 'again'>): number => {
  if (card.reps === 0) return grade === 'easy' ? 4 : 1;
  if (card.reps === 1) return grade === 'hard' ? 3 : grade === 'good' ? 6 : 8;
  const factor = grade === 'hard' ? 1.2 : grade === 'good' ? card.ease : card.ease * 1.3;
  return Math.min(365, Math.max(card.intervalDays + 1, Math.round(card.intervalDays * factor)));
};

export function schedule(card: SrsCard, grade: Grade, now: number): SrsCard {
  if (grade === 'again') {
    return { ...card, reps: 0, lapses: card.lapses + 1, intervalDays: 0, ease: Math.max(1.3, card.ease - 0.2), dueAt: now + RELEARN_MS, missed: true };
  }
  const intervalDays = nextInterval(card, grade);
  const change = grade === 'hard' ? -0.15 : grade === 'easy' ? 0.15 : 0;
  const rest = { ...card };
  delete rest.missed;
  return { ...rest, reps: card.reps + 1, intervalDays, ease: Math.min(5, Math.max(1.3, card.ease + change)), dueAt: now + intervalDays * DAY_MS };
}

/**
 * What a quiz or game answer does to a card. A miss always counts. A right answer
 * only moves a card that was due or missed, so replaying a game can't push words
 * months away.
 */
export function afterAnswer(card: SrsCard | undefined, lexemeId: string, right: boolean, now: number): SrsCard | null {
  if (!right) return schedule(card ?? newCard(lexemeId, now), 'again', now);
  if (!card) return newCard(lexemeId, now);
  return card.dueAt <= now || card.missed ? schedule(card, 'good', now) : null;
}

export const dueCards = (cards: readonly SrsCard[], now: number): SrsCard[] =>
  cards.filter((c) => c.dueAt <= now).sort((a, b) => a.dueAt - b.dueAt);

export const missedCards = (cards: readonly SrsCard[]): SrsCard[] =>
  cards.filter((c) => c.missed).sort((a, b) => b.lapses - a.lapses || a.dueAt - b.dueAt);

/** Learning until it has survived a few days, mastered once it survives three weeks. */
export const mastery = (card: SrsCard): 'new' | 'learning' | 'mastered' =>
  card.intervalDays >= 21 ? 'mastered' : card.reps > 0 ? 'learning' : 'new';
