import { describe, expect, it } from 'vitest';
import { activeDays, localDay, previousDay, rankFor, streakLength, type Activity } from '@/engine/progress';

const activity = (kind: Activity['kind'], day: string, id = crypto.randomUUID()): Activity => ({ id, kind, refId: 'x', xp: 1, day, at: 0 });

it('uses the local calendar day, even just before midnight', () => {
  expect(localDay(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
  expect(localDay(new Date(2027, 0, 1, 0, 1))).toBe('2027-01-01');
});

it('steps back over months, years and leap days', () => {
  expect(previousDay('2027-01-01')).toBe('2026-12-31');
  expect(previousDay('2028-03-01')).toBe('2028-02-29');
});

describe('streaks', () => {
  it('counts back from today, or from yesterday if today is still empty', () => {
    const days = new Set(['2026-12-20', '2026-12-21', '2026-12-22']);
    expect(streakLength(days, '2026-12-22')).toBe(3);
    expect(streakLength(days, '2026-12-23')).toBe(3);
    expect(streakLength(days, '2026-12-24')).toBe(0);
  });

  it('needs ten reviews, or one finished activity, and ignores imported progress', () => {
    const nine = Array.from({ length: 9 }, () => activity('review', '2026-12-22'));
    expect(activeDays(nine).size).toBe(0);
    expect(activeDays([...nine, activity('review', '2026-12-22')]).size).toBe(1);
    expect(activeDays([activity('lesson', '2026-12-22')]).size).toBe(1);
    expect(activeDays([activity('imported', '2026-12-22')]).size).toBe(0);
  });
});

it('ranks from Tân Binh to Trạng Nguyên', () => {
  expect(rankFor(0)).toMatchObject({ rank: { name: 'Tân Binh' }, next: { name: 'Học Trò' } });
  expect(rankFor(199).rank.name).toBe('Tân Binh');
  expect(rankFor(200).rank.name).toBe('Học Trò');
  expect(rankFor(999_999)).toMatchObject({ rank: { name: 'Trạng Nguyên' }, next: null });
});
