/** Builds self-made quizzes: which words, how many, how hard. */
import type { Dialect } from '@/content/types';
import type { Lexeme } from '@/content/deck';
import { shuffle } from './practice';
import { stripTone, toneOf } from './vietnamese';

export const DIFFICULTIES = ['easy', 'medium', 'hard', 'listening'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];
export const LENGTHS = [5, 10, 20, 30] as const;

export interface Question {
  item: Lexeme;
  /** Easy shows Vietnamese. Medium shows English. Hard is typed. Listening is heard. */
  mode: Difficulty;
  options: Lexeme[];
}

/** Wrong answers that are worth telling apart: same letters first, then same topic. */
function distractors(item: Lexeme, pool: readonly Lexeme[], count: number, tricky: boolean, dialect: Dialect): Lexeme[] {
  const others = shuffle(pool.filter((o) => o.id !== item.id && o.en !== item.en && o[dialect] !== item[dialect]));
  const score = (o: Lexeme) => (tricky && stripTone(o[dialect]) === stripTone(item[dialect]) ? 2 : 0) + (o.topic === item.topic ? 1 : 0);
  const picked: Lexeme[] = [];
  for (const o of others.sort((a, b) => score(b) - score(a))) {
    if (!picked.some((p) => p.en === o.en || p[dialect] === o[dialect])) picked.push(o);
    if (picked.length === count) break;
  }
  return picked;
}

export function buildQuiz(all: readonly Lexeme[], topics: readonly string[], length: number, difficulty: Difficulty, dialect: Dialect): Question[] {
  const chosen = all.filter((l) => topics.includes(l.topic));
  return shuffle(chosen).slice(0, length).map((item) => ({
    item,
    mode: difficulty,
    options: difficulty === 'hard' ? [] : shuffle([item, ...distractors(item, all, difficulty === 'easy' ? 2 : 3, difficulty !== 'easy', dialect)]),
  }));
}

/** Typed answers must have every mark. Case, punctuation and where the tone mark sits don't matter. */
export const sameText = (a: string, b: string): boolean => {
  const tidy = (s: string) =>
    s.normalize('NFC').toLocaleLowerCase('vi').replace(/[.,!?…’'"]/g, '').trim().split(/\s+/)
      .map((w) => `${stripTone(w)}:${toneOf(w)}`).join(' ');
  return tidy(a) === tidy(b);
};
