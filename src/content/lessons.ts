/** Lessons, kept apart from the rest of the content so only the pages that teach them load it. */
import a0 from './data/lessons-a0.json';
import a1 from './data/lessons-a1.json';
import a2 from './data/lessons-a2.json';
import b1 from './data/lessons-b1.json';
import b2 from './data/lessons-b2.json';
import c1 from './data/lessons-c1.json';
import c2 from './data/lessons-c2.json';
import testsA2 from './data/tests-a2.json';
import testsB1 from './data/tests-b1.json';
import testsB2 from './data/tests-b2.json';
import testsC1 from './data/tests-c1.json';
import testsC2 from './data/tests-c2.json';
import testsA0 from './data/tests-a0.json';
import testsA1 from './data/tests-a1.json';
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
  builds: readonly { id: string; en: string; parts: readonly string[]; also?: readonly string[] | undefined; why: string }[];
  recap: string;
}

export const LESSONS: readonly Lesson[] = [...a0, ...a1, ...a2, ...b1, ...b2, ...c1, ...c2] as readonly Lesson[];

/** The conversation part of the test that follows every fifth lesson. */
export interface LevelTest {
  /** Level and block, such as a0-1 for lessons 1 to 5. */
  id: string;
  level: Level;
  /** The first option is the right reply. */
  turns: readonly { id: string; vi: string; en: string; options: readonly string[]; why: string }[];
}

export const TESTS: readonly LevelTest[] = [...testsA0, ...testsA1, ...testsA2, ...testsB1, ...testsB2, ...testsC1, ...testsC2] as readonly LevelTest[];

/** A test is passed at this share of right answers. */
export const PASS = 0.7;
export const PASS_XP = 30;

/** The five lessons a test covers. */
export function covered(test: LevelTest): readonly Lesson[] {
  const block = Number(test.id.split('-')[1]);
  return LESSONS.filter((l) => l.level === test.level).slice((block - 1) * 5, block * 5);
}

/** The test that falls due after this lesson, if it closes a block of five. */
export const testAfter = (lesson: Lesson): LevelTest | undefined => TESTS.find((t) => covered(t).at(-1)?.id === lesson.id);

/** Single syllables with a pitch-checked recording are spoken with that one. */
export const clipId = (word: LessonWord, text: string): string => WORDS.find((w) => w.text === text)?.id ?? word.id;
