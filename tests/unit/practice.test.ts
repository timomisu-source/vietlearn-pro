import { LESSONS, TESTS } from '@/content/lessons';
import numbers from '@/content/data/numbers.json';
import spoken from '@/content/data/spoken.json';
import { readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { CLIPS, EPISODES, PHRASE_GROUPS, PHRASES, PROVERBS, READINGS, SCENARIOS, SENTENCES, sentenceText, STORIES, VOCAB, WORDS } from '@/content/library';
import { DIALECTS, LEVELS } from '@/content/types';
import { choicesFor, dailyPick, daysBetween, questsFor, shuffle, sniperWords, soundOf, stageTones, suggestedStage } from '@/engine/practice';
import { lintVietnamese, stripTone, toneOf } from '@/engine/vietnamese';

const activity = (refId: string, xp = 15, kind: 'game' | 'lesson' | 'culture' = 'game') => ({ id: refId, kind, refId, xp, day: '2026-12-23', at: 0 });

it('has only possible Vietnamese in every phrase, proverb and word', () => {
  const lines = [
    ...WORDS.map((w) => w.text),
    ...PHRASES.flatMap((p) => [p.north, p.south]),
    ...PROVERBS.map((p) => p.text),
    ...STORIES.flatMap((s) => s.words.map((w) => w.text)),
    ...VOCAB.flatMap((w) => [w.text, w.south ?? w.text]),
  ];
  for (const line of lines) {
    expect(lintVietnamese(line), line).toEqual([]);
    expect(line).toBe(line.normalize('NFC'));
  }
});

const allIds = [
  ...[...WORDS, ...PHRASES, ...STORIES.flatMap((s) => s.words), ...VOCAB, ...SENTENCES].map((x) => x.id),
  ...PROVERBS.map((p) => `proverb-${p.id}`),
  ...READINGS.flatMap((r) => r.sentences.map((x) => x.id)),
  ...EPISODES.flatMap((e) => e.lines.map((x) => x.id)),
  ...SCENARIOS.flatMap((s) => s.turns.flatMap((t) => [t.id, `${t.id}-r`])),
  ...LESSONS.flatMap((l) => [...l.words, ...l.builds].map((x) => x.id)),
  ...TESTS.flatMap((t) => t.turns.map((x) => x.id)),
];

it('gives every item its own id, so recordings never clash', () => {
  expect(new Set(allIds).size).toBe(allIds.length);
});

it('has the content the app promises', () => {
  expect(STORIES.length).toBeGreaterThanOrEqual(20);
  expect(SCENARIOS.length).toBeGreaterThanOrEqual(30);
  for (const s of SCENARIOS) {
    for (const t of s.turns) {
      expect(t.replies.filter((r) => r.id), t.id).toHaveLength(1);
      expect(t.replies.filter((r) => r.why), t.id).toHaveLength(2);
    }
  }
  for (const set of [...READINGS, ...EPISODES]) for (const q of set.questions) expect(new Set(q.options).size).toBe(3);
  for (const s of SENTENCES) expect(sentenceText(s.parts).length).toBeGreaterThan(3);
});

it('has enough words for every tone, and phrases for every situation', () => {
  for (const tone of stageTones(3, 'north')) expect(WORDS.filter((w) => toneOf(w.text) === tone).length).toBeGreaterThanOrEqual(6);
  for (const { id } of PHRASE_GROUPS) expect(PHRASES.filter((p) => p.group === id).length).toBeGreaterThanOrEqual(3);
});

it('gives every story two sources and a question', () => {
  for (const story of STORIES) {
    expect(story.sources.length).toBeGreaterThanOrEqual(2);
    expect(new Set(story.check.options).size).toBe(3);
  }
});

it('lists clips only for content that exists, and covers every tone in both accents', () => {
  // Games also speak numbers, clock times, prices, dice faces and phở orders.
  const ids = new Set([...allIds, ...numbers.map((x) => `number-${x.n}`), ...spoken.map((x) => x.id), ...Array.from({ length: 6 }, (_, i) => `baucua-${i}`)]);
  for (const key of Object.keys(CLIPS)) expect(ids, key).toContain(key.split('/')[2]);
  for (const dialect of DIALECTS) {
    for (const tone of stageTones(3, dialect)) {
      const recorded = WORDS.filter((w) => soundOf(toneOf(w.text), dialect) === tone && (`${dialect}/f/${w.id}` in CLIPS || `${dialect}/m/${w.id}` in CLIPS));
      expect(recorded.length, `${dialect} ${tone}`).toBeGreaterThanOrEqual(3);
    }
  }
});

it('ships exactly the clips on its list', () => {
  const files = readdirSync('public/audio', { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.mp3'));
  expect(files.map((f) => f.replaceAll('\\', '/').replace('.mp3', '')).sort()).toEqual(Object.keys(CLIPS).sort());
});

it('treats hỏi and ngã as one sound in the South only', () => {
  expect(stageTones(3, 'south')).toEqual(['ngang', 'huyen', 'sac', 'hoi', 'nang']);
  expect(stageTones(3, 'north')).toHaveLength(6);
  expect(sniperWords(WORDS, ['hoi'], 'south').some((w) => stripTone(w.text) !== '' && toneOf(w.text) === 'nga')).toBe(true);
});

it('deals ten fresh words spread across the tones', () => {
  const words = sniperWords(WORDS, stageTones(1, 'north'), 'north');
  expect(words).toHaveLength(10);
  expect(new Set(words.map((w) => w.id)).size).toBe(10);
  for (const tone of stageTones(1, 'north')) expect(words.filter((w) => toneOf(w.text) === tone).length).toBeGreaterThanOrEqual(3);
  expect(sniperWords([], ['sac'], 'north')).toEqual([]);
});

it('suggests the next stage only after 8 out of 10 in the same accent', () => {
  expect(suggestedStage([], 'south')).toBe(1);
  expect(suggestedStage([activity('sniper:south:1', 11)], 'south')).toBe(1);
  expect(suggestedStage([activity('sniper:south:1', 12)], 'south')).toBe(2);
  expect(suggestedStage([activity('sniper:south:1', 12)], 'north')).toBe(1);
});

it('offers three different choices including the right one', () => {
  const [first] = PHRASES;
  if (!first) throw new Error('no phrases');
  const choices = choicesFor(first, PHRASES);
  expect(choices).toContain(first);
  expect(new Set(choices.map((c) => c.id)).size).toBe(3);
  expect(shuffle([1, 2, 3]).sort()).toEqual([1, 2, 3]);
});

it('ticks off today only for things done today', () => {
  const done = [activity('sniper:south:1'), activity('phrases:meet', 20, 'lesson'), activity('story:tet', 15, 'culture')];
  expect(questsFor(done, '2026-12-23')).toEqual({ ear: true, voice: true, culture: true });
  expect(questsFor(done, '2026-12-24')).toEqual({ ear: false, voice: false, culture: false });
});

it('counts days across months and picks one item a day', () => {
  expect(daysBetween('2026-12-23', '2027-02-06')).toBe(45);
  expect(dailyPick(PROVERBS, '2026-12-23')).toBe(dailyPick(PROVERBS, '2026-12-23'));
  expect(dailyPick(PROVERBS, '2026-12-23')).not.toBe(dailyPick(PROVERBS, '2026-12-24'));
});

it('does not give the right conversation reply away by its length', () => {
  const turns = SCENARIOS.flatMap((s) => s.turns);
  const longest = turns.filter((t) => t.replies[0] !== undefined && t.replies[0].vi.length >= Math.max(...t.replies.map((r) => r.vi.length)));
  expect(longest.length / turns.length).toBeLessThan(0.5);
});

it('never lets the longest answer give the question away', () => {
  const share = (sets: readonly (readonly string[])[]) =>
    sets.filter(([right = '', ...wrong]) => wrong.every((other) => right.length > other.length)).length / sets.length;
  const groups = {
    ...Object.fromEntries(LEVELS.map((level) => [`${level} lessons`, LESSONS.filter((l) => l.level === level).flatMap((l) => l.checks.map((c) => c.options))])),
    ...Object.fromEntries(LEVELS.map((level) => [`${level} tests`, TESTS.filter((t) => t.level === level).flatMap((t) => t.turns.map((u) => u.options))])),
    stories: STORIES.map((s) => s.check.options),
    'reading and listening': [...READINGS, ...EPISODES].flatMap((r) => r.questions.map((q) => q.options)),
    talk: SCENARIOS.flatMap((s) => s.turns.map((t) => t.replies.map((r) => r.vi))),
  };
  // Chance is one in three.
  for (const [name, sets] of Object.entries(groups)) expect(share(sets), name).toBeLessThanOrEqual(0.4);
});
