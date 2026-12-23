/** Badges and the monthly goal, worked out from what was actually done. */
import { activeDays, streakLength, type Activity, type SrsCard } from './progress';
import { mastery } from './srs';

export interface Badge {
  id: string;
  name: string;
  gloss: string;
  need: string;
  goal: number;
  count: (activities: readonly Activity[], cards: readonly SrsCard[]) => number;
}

const distinct = (activities: readonly Activity[], kind: Activity['kind'], prefix = '') =>
  new Set(activities.filter((a) => a.kind === kind && a.refId.startsWith(prefix)).map((a) => a.refId)).size;

/** The longest run of days ever, so a badge is never taken away. */
export function bestStreak(activities: readonly Activity[]): number {
  const days = activeDays(activities);
  return [...days].reduce((best, day) => Math.max(best, streakLength(days, day)), 0);
}

export const BADGES: readonly Badge[] = [
  { id: 'first', name: 'Bước đầu', gloss: 'First step', need: 'Finish anything once', goal: 1, count: (a) => a.filter((x) => x.kind !== 'imported').length },
  { id: 'streak3', name: 'Đều đặn', gloss: 'Steady', need: 'Practise 3 days in a row', goal: 3, count: (a) => bestStreak(a) },
  { id: 'streak14', name: 'Bền chí', gloss: 'Persistent', need: 'Practise 14 days in a row', goal: 14, count: (a) => bestStreak(a) },
  { id: 'words25', name: 'Góp chữ', gloss: 'Word gatherer', need: 'Collect 25 flashcards', goal: 25, count: (_, c) => c.length },
  { id: 'words150', name: 'Kho chữ', gloss: 'Word store', need: 'Collect 150 flashcards', goal: 150, count: (_, c) => c.length },
  { id: 'master', name: 'Thuộc lòng', gloss: 'By heart', need: 'Master 20 flashcards', goal: 20, count: (_, c) => c.filter((x) => mastery(x) === 'mastered').length },
  { id: 'games', name: 'Ham chơi', gloss: 'Keen player', need: 'Try 8 different games', goal: 8, count: (a) => distinct(a, 'game', 'game:') },
  { id: 'stories', name: 'Du khách', gloss: 'Traveller', need: 'Read 7 stories', goal: 7, count: (a) => distinct(a, 'culture', 'story:') },
  { id: 'allstories', name: 'Thổ địa', gloss: 'Local expert', need: 'Read 21 stories', goal: 21, count: (a) => distinct(a, 'culture', 'story:') },
  { id: 'reader', name: 'Mọt sách', gloss: 'Bookworm', need: 'Finish 5 reading passages', goal: 5, count: (a) => distinct(a, 'lesson', 'read:') },
  { id: 'listener', name: 'Thính tai', gloss: 'Sharp ears', need: 'Finish 5 audio episodes', goal: 5, count: (a) => distinct(a, 'lesson', 'episode:') },
];

export const MONTHLY_GOAL_DAYS = 20;

/** Days practised in the month of `today`, against the month's goal. */
export function monthProgress(activities: readonly Activity[], today: string): { days: number; goal: number } {
  const month = today.slice(0, 7);
  return { days: [...activeDays(activities)].filter((d) => d.startsWith(month)).length, goal: MONTHLY_GOAL_DAYS };
}
