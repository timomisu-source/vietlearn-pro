import { beforeEach, describe, expect, it } from 'vitest';
import { useProgress } from '@/app/progress';
import type { Activity, SrsCard } from '@/engine/progress';
import { parseBackup, toBackup } from '@/services/backup';
import { readLegacyProgress } from '@/services/legacy';
import { IndexedDbRepository, MemoryRepository, openRepository, type ProgressRepository } from '@/services/repository';

const now = new Date(2026, 11, 23, 9);
const activity: Activity = { id: 'a1', kind: 'lesson', refId: 'a0-1', xp: 20, day: '2026-12-23', at: 1 };
const card: SrsCard = { lexemeId: 'pho', ease: 2.5, intervalDays: 1, reps: 1, lapses: 0, dueAt: 5 };
const data = { activities: [activity], cards: [card], legacyWords: ['Phở bò'] };

describe.each([
  ['IndexedDB', () => new IndexedDbRepository(crypto.randomUUID())],
  ['memory', () => new MemoryRepository()],
])('%s repository', (_name, create) => {
  let repository: ProgressRepository;
  beforeEach(() => { repository = create(); });

  it('saves, updates by id and reloads', async () => {
    await repository.addActivity(activity);
    await repository.addActivity({ ...activity, xp: 25 });
    await repository.putCards([card, { ...card, lexemeId: 'com' }]);
    await repository.putCards([{ ...card, reps: 2 }]);
    const loaded = await repository.load();
    expect(loaded.activities).toEqual([{ ...activity, xp: 25 }]);
    expect(loaded.cards).toHaveLength(2);
    expect(loaded.cards.find((c) => c.lexemeId === 'pho')?.reps).toBe(2);
  });

  it('replaces everything', async () => {
    await repository.addActivity({ ...activity, id: 'old' });
    await repository.replaceAll(data);
    expect(await repository.load()).toEqual(data);
  });
});

it('keeps the old progress if a replacement fails partway', async () => {
  const repository = new IndexedDbRepository(crypto.randomUUID());
  await repository.replaceAll(data);
  const broken = { ...data, activities: [], cards: [{ ...card, lexemeId: undefined as unknown as string }] };
  await expect(repository.replaceAll(broken)).rejects.toThrow();
  expect(await repository.load()).toEqual(data);
});

it('falls back to memory when the browser refuses storage', async () => {
  const { repository } = await openRepository(() => { throw new Error('denied'); });
  expect(repository.durable).toBe(false);
});

describe('progress files', () => {
  it('round-trips', () => expect(parseBackup(JSON.stringify(toBackup(data, now)))).toEqual(data));

  it.each([
    ['not JSON', 'hello'],
    ['another app', JSON.stringify({ ...toBackup(data, now), app: 'other' })],
    ['negative XP', JSON.stringify(toBackup({ ...data, activities: [{ ...activity, xp: -5 }] }, now))],
    ['an impossible date', JSON.stringify(toBackup({ ...data, activities: [{ ...activity, day: '2026-13-45' }] }, now))],
    ['extra fields', JSON.stringify({ ...toBackup(data, now), script: 'x' })],
  ])('rejects %s', (_name, json) => expect(parseBackup(json)).toBeNull());
});

describe('progress from the old app', () => {
  it('removes the 120 XP and five words every new user was given', () => {
    localStorage.setItem('vl_xp', '270');
    localStorage.setItem('vl_mastered', JSON.stringify(['Xin chào', 'Tôi', 'Đi thẳng', 'Đi thẳng', 7]));
    const legacy = readLegacyProgress(localStorage, now);
    expect(legacy?.activity).toMatchObject({ kind: 'imported', xp: 150, day: '2026-12-23' });
    expect(legacy?.words).toEqual(['Đi thẳng']);
  });

  it('ignores untouched or damaged data', () => {
    expect(readLegacyProgress(localStorage, now)).toBeNull();
    localStorage.setItem('vl_xp', '120');
    localStorage.setItem('vl_mastered', '{broken');
    expect(readLegacyProgress(localStorage, now)).toBeNull();
  });

  it('is imported once, and the old keys are left alone', async () => {
    localStorage.setItem('vl_xp', '170');
    const repository = new IndexedDbRepository(crypto.randomUUID());
    await useProgress.getState().open(repository);
    expect(useProgress.getState()).toMatchObject({ importedFromOldApp: true, durable: true });
    expect(useProgress.getState().activities).toHaveLength(1);
    await useProgress.getState().open(repository);
    expect(useProgress.getState().importedFromOldApp).toBe(false);
    expect(useProgress.getState().activities).toHaveLength(1);
    expect(localStorage.getItem('vl_xp')).toBe('170');
  });
});
