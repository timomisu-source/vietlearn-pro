/** Lessons, kept apart from the rest of the content so only the pages that teach them load it. */
import a0 from './data/lessons-a0.json';
import a1 from './data/lessons-a1.json';
import { WORDS } from './library';
import type { Level } from './types';

export interface LessonWord {
  id: string;
  text: string;
  en: string;
  /** Southern form where it differs from the northern one. */
  south?: string;
}

export interface Lesson {
  id: string;
  level: Level;
  title: string;
  canDo: string;
  hook: { title: string; body: string };
  words: readonly LessonWord[];
  notes: readonly { title: string; body: string }[];
  /** The first option is the right one. The player shuffles them. */
  checks: readonly { prompt: string; options: readonly string[]; why: string }[];
  builds: readonly { id: string; en: string; parts: readonly string[]; why: string }[];
  recap: string;
}

export const LESSONS: readonly Lesson[] = [...a0, ...a1] as readonly Lesson[];

/** Single syllables with a pitch-checked recording are spoken with that one. */
export const clipId = (word: LessonWord, text: string): string => WORDS.find((w) => w.text === text)?.id ?? word.id;
