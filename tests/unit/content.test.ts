import { lessonSchema } from '@/content/schema';
import { LESSONS, testAfter, TESTS } from '@/content/lessons';
import { expect, it } from 'vitest';
import { LEVEL_PLANS } from '@/content/curriculum';
import { lexemeSchema, scenarioSchema } from '@/content/schema';
import { LEVELS, TONES } from '@/content/types';
import { TONE_INFO } from '@/content/tones';
import { RANKS } from '@/engine/progress';
import { lintVietnamese, stripTone, toneOf } from '@/engine/vietnamese';

it('describes every tone once, with an example that carries it', () => {
  expect(TONE_INFO.map((t) => t.id).sort()).toEqual([...TONES].sort());
  for (const tone of TONE_INFO) {
    expect(toneOf(tone.example)).toBe(tone.id);
    expect(stripTone(tone.example)).toBe('ma');
    expect(lintVietnamese(`${tone.name} ${tone.example}`)).toEqual([]);
  }
});

it('keeps contour points in time order and inside the pitch range', () => {
  for (const { contour } of TONE_INFO.flatMap((t) => [{ contour: t.contour.north }, { contour: t.contour.south }])) {
    const times = contour.points.map(([time]) => time);
    expect(times).toEqual([...times].sort((a, b) => a - b));
    expect(times[0]).toBe(0);
    expect(times.at(-1)).toBe(1);
    for (const [, pitch] of contour.points) {
      expect(pitch).toBeGreaterThanOrEqual(1);
      expect(pitch).toBeLessThanOrEqual(5);
    }
  }
});

it('merges hỏi and ngã in the South only', () => {
  const [hoi, nga] = ['hoi', 'nga'].map((id) => TONE_INFO.find((t) => t.id === id));
  expect(hoi?.contour.south).toEqual(nga?.contour.south);
  expect(hoi?.contour.north).not.toEqual(nga?.contour.north);
});

it('plans all seven levels in order, 30 lesson parts each', () => {
  expect(LEVEL_PLANS.map((p) => p.level)).toEqual([...LEVELS]);
  expect(LEVEL_PLANS.reduce((sum, p) => sum + p.lessons, 0)).toBe(210);
  for (const level of LEVELS) expect(LESSONS.filter((l) => l.level === level)).toHaveLength(30);
  // A test with a conversation follows every fifth lesson.
  for (const lesson of LESSONS) expect(Boolean(testAfter(lesson)), lesson.id).toBe(LESSONS.filter((l) => l.level === lesson.level).indexOf(lesson) % 5 === 4);
  for (const t of TESTS) for (const turn of t.turns) expect(new Set(turn.options).size, turn.id).toBe(3);
  for (const lesson of LESSONS) lessonSchema.parse(lesson);
  const ids = LESSONS.flatMap((l) => [l.id, ...l.words.map((w) => w.id), ...l.builds.map((b) => b.id)]);
  expect(new Set(ids).size).toBe(ids.length);
  for (const l of LESSONS) for (const c of l.checks) expect(new Set(c.options).size).toBe(3);
  for (const l of LESSONS) for (const w of l.words) expect(lintVietnamese(w.south ?? w.text, ['pin', 'qr', 'dzậy']), w.text).toEqual([]);
});

it('uses possible Vietnamese for places and ranks', () => {
  for (const name of [...LEVEL_PLANS.map((p) => p.stop), ...RANKS.map((r) => r.name)]) expect(lintVietnamese(name)).toEqual([]);
});

const lexeme = {
  id: 'pho', level: 'A0', north: { text: 'phở' }, south: { text: 'phở' }, en: 'pho', tones: ['hoi'], tags: ['food'],
  example: { north: 'Tôi ăn phở.', south: 'Tôi ăn phở.', en: 'I eat pho.' }, review: 'draft',
};

it('rejects content with unknown fields or unstable ids', () => {
  expect(lexemeSchema.safeParse(lexeme).success).toBe(true);
  expect(lexemeSchema.safeParse({ ...lexeme, id: 'Phở' }).success).toBe(false);
  expect(lexemeSchema.safeParse({ ...lexeme, typo: 1 }).success).toBe(false);
});

it('requires feedback on every reply in a conversation', () => {
  const reply = { text: 'Chào chị.', en: 'Hello.', next: null, quality: 'great' };
  const scenario = (replies: unknown[]) => ({
    id: 'cafe', level: 'A0', dialect: 'south', title: 'Café', setting: 'Morning',
    pronouns: { learner: 'em', partner: 'chị', why: 'She is a little older.' },
    start: 'hello', nodes: { hello: { text: 'Chào em!', en: 'Hello!', replies } },
  });
  expect(scenarioSchema.safeParse(scenario([{ ...reply, feedback: 'Warm and polite.' }])).success).toBe(true);
  expect(scenarioSchema.safeParse(scenario([reply])).success).toBe(false);
});
