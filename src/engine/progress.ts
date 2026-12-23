export const ACTIVITY_KINDS = ['lesson', 'review', 'roleplay', 'game', 'culture', 'imported'] as const;

export interface Activity {
  id: string;
  kind: (typeof ACTIVITY_KINDS)[number];
  refId: string;
  xp: number;
  /** The learner's own calendar day, YYYY-MM-DD. */
  day: string;
  at: number;
}

export interface SrsCard {
  lexemeId: string;
  ease: number;
  intervalDays: number;
  reps: number;
  lapses: number;
  dueAt: number;
  /** Answered wrong since the last time it was answered right. */
  missed?: boolean;
}

/** Local calendar day. toISOString() would use UTC and break streaks near midnight. */
export function localDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${String(date.getFullYear()).padStart(4, '0')}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function previousDay(day: string): string {
  const [y = 0, m = 1, d = 1] = day.split('-').map(Number);
  return localDay(new Date(y, m - 1, d - 1));
}

/** A day counts with anything finished, or with ten single-card reviews. */
export function activeDays(activities: readonly Activity[]): Set<string> {
  const reviews = new Map<string, number>();
  const days = new Set<string>();
  for (const { kind, day } of activities) {
    if (kind === 'imported') continue;
    if (kind !== 'review') days.add(day);
    else {
      const count = (reviews.get(day) ?? 0) + 1;
      reviews.set(day, count);
      if (count >= 10) days.add(day);
    }
  }
  return days;
}

/** Consecutive active days. Today still being empty does not end a streak. */
export function streakLength(days: ReadonlySet<string>, today: string): number {
  let day = days.has(today) ? today : previousDay(today);
  let length = 0;
  while (days.has(day)) {
    length += 1;
    day = previousDay(day);
  }
  return length;
}

export const RANKS = [
  { name: 'Tân Binh', gloss: 'New recruit', from: 0 },
  { name: 'Học Trò', gloss: 'Pupil', from: 200 },
  { name: 'Tú Tài', gloss: 'First degree', from: 800 },
  { name: 'Cử Nhân', gloss: 'Graduate', from: 2000 },
  { name: 'Học Giả', gloss: 'Scholar', from: 4500 },
  { name: 'Tiến Sĩ', gloss: 'Doctor', from: 9000 },
  { name: 'Trạng Nguyên', gloss: 'First laureate', from: 16000 },
] as const;

export type Rank = (typeof RANKS)[number];

export function rankFor(xp: number): { rank: Rank; next: Rank | null } {
  let index = 0;
  RANKS.forEach((rank, i) => {
    if (xp >= rank.from) index = i;
  });
  return { rank: RANKS[index] ?? RANKS[0], next: RANKS[index + 1] ?? null };
}
