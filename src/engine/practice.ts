import type { Dialect, Tone } from '@/content/types';
import type { Activity } from './progress';
import { toneOf } from './vietnamese';

/** A whole number from 0 up to, not including, `n`. */
export const randomInt = (n: number): number => Math.floor(Math.random() * n);

export type Random = () => number;

export function shuffle<T>(items: readonly T[], random: Random = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j] as T, result[i] as T];
  }
  return result;
}

/** Tones that sound different. Saigon speakers say hỏi and ngã the same way. */
export function soundOf(tone: Tone, dialect: Dialect): Tone {
  return dialect === 'south' && tone === 'nga' ? 'hoi' : tone;
}

/** Each stage adds the tones that are hardest to tell from the ones before. */
export const SNIPER_STAGES = [
  { id: 1, title: 'Flat, falling, rising', tones: ['ngang', 'huyen', 'sac'] },
  { id: 2, title: 'Add the heavy tone', tones: ['ngang', 'huyen', 'sac', 'nang'] },
  { id: 3, title: 'All the tones', tones: ['ngang', 'huyen', 'sac', 'hoi', 'nga', 'nang'] },
] as const satisfies readonly { id: number; title: string; tones: readonly Tone[] }[];

export const SNIPER_ROUNDS = 10;
export const SNIPER_XP = 15;

export function stageTones(stage: number, dialect: Dialect): Tone[] {
  const tones: readonly Tone[] = (SNIPER_STAGES.find((s) => s.id === stage) ?? SNIPER_STAGES[0]).tones;
  return tones.filter((tone) => soundOf(tone, dialect) === tone);
}

/** Moves on after 8 out of 10. No stage is ever locked. */
export function suggestedStage(activities: readonly Activity[], dialect: Dialect): number {
  const passed = (stage: number) =>
    activities.some((a) => a.refId === `sniper:${dialect}:${stage}` && a.xp >= Math.round(SNIPER_XP * 0.8));
  return SNIPER_STAGES.find((s) => !passed(s.id))?.id ?? SNIPER_STAGES.length;
}

/** Spreads the tones evenly, and never repeats a word while a fresh one is left. */
export function sniperWords<T extends { text: string }>(words: readonly T[], tones: readonly Tone[], dialect: Dialect, random: Random = Math.random): T[] {
  const piles = tones.map((tone) => shuffle(words.filter((w) => soundOf(toneOf(w.text), dialect) === tone), random)).filter((pile) => pile.length > 0);
  if (piles.length === 0) return [];
  const picked = Array.from({ length: SNIPER_ROUNDS }, (_, i) => {
    const pile = piles[i % piles.length] as T[];
    return pile[Math.floor(i / piles.length) % pile.length] as T;
  });
  return shuffle(picked, random);
}

/** The right answer plus two others, in random order. */
export function choicesFor<T extends { id: string }>(answer: T, pool: readonly T[], random: Random = Math.random): T[] {
  return shuffle([answer, ...shuffle(pool.filter((item) => item.id !== answer.id), random).slice(0, 2)], random);
}

export function questsFor(activities: readonly Activity[], day: string): { ear: boolean; voice: boolean; culture: boolean } {
  const today = activities.filter((a) => a.day === day);
  return {
    ear: today.some((a) => a.kind === 'game'),
    voice: today.some((a) => a.refId.startsWith('phrases:')),
    culture: today.some((a) => a.kind === 'culture'),
  };
}

const dayNumber = (day: string): number => {
  const [y = 0, m = 1, d = 1] = day.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86_400_000);
};

export const daysBetween = (from: string, to: string): number => dayNumber(to) - dayNumber(from);

/** The same item all day, a different one tomorrow. */
export function dailyPick<T>(items: readonly T[], day: string): T | undefined {
  return items[dayNumber(day) % items.length];
}
