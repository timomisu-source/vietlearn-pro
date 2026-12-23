import { z } from 'zod';
import { DIALECTS, LEVELS, TONES } from '../types';

export const levelSchema = z.enum(LEVELS);
export const toneSchema = z.enum(TONES);
export const dialectSchema = z.enum(DIALECTS);


const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'ids are lowercase words joined by hyphens');
const text = z.string().trim().min(1);

/** How far a Vietnamese string has been checked. Only a person can grant `native-verified`. */
export const reviewSchema = z.enum(['draft', 'linguist-pass', 'native-verified']);

export const dialectFormSchema = z.strictObject({
  text,
  ipa: text.optional(),
  note: text.optional(),
  audio: text.optional(),
});

/** One word or fixed phrase. Never several joined with a slash: SRS schedules one item at a time. */
export const lexemeSchema = z.strictObject({
  id,
  level: levelSchema,
  north: dialectFormSchema,
  south: dialectFormSchema,
  en: text,
  literal: text.optional(),
  tones: z.array(toneSchema).min(1),
  tags: z.array(text),
  example: z.strictObject({ north: text, south: text, en: text }),
  review: reviewSchema,
});

const choice = z.strictObject({ text, correct: z.boolean(), feedback: text });

export const lessonStepSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('hook'), title: text, body: text }),
  z.strictObject({ kind: z.literal('present'), lexemeId: id }),
  z.strictObject({ kind: z.literal('notice'), title: text, body: text }),
  z.strictObject({ kind: z.literal('choose'), prompt: text, choices: z.array(choice).min(2) }),
  z.strictObject({ kind: z.literal('build'), en: text, answer: z.array(text).min(2), explanation: text }),
  z.strictObject({ kind: z.literal('recap'), body: text }),
]);

export const lessonSchema = z.strictObject({
  id,
  level: levelSchema,
  order: z.int().positive(),
  title: text,
  minutes: z.int().min(3).max(15),
  canDo: text,
  steps: z.array(lessonStepSchema).min(3),
  lexemeIds: z.array(id),
  cultureId: id.optional(),
});

const replySchema = z.strictObject({
  text,
  en: text,
  next: id.nullable(),
  quality: z.enum(['great', 'ok', 'off']),
  feedback: text,
});

/** A branching scripted conversation. It must always work with no network and no API key. */
export const scenarioSchema = z.strictObject({
  id,
  level: levelSchema,
  dialect: dialectSchema,
  title: text,
  setting: text,
  pronouns: z.strictObject({ learner: text, partner: text, why: text }),
  start: id,
  nodes: z.record(id, z.strictObject({ text, en: text, replies: z.array(replySchema) })),
});

export const cultureStorySchema = z.strictObject({
  id,
  topic: z.enum(['food', 'history', 'life']),
  level: levelSchema,
  title: text,
  body: z.array(text).min(1),
  perspectives: z.array(z.strictObject({ who: text, body: text })).optional(),
  sources: z.array(z.strictObject({ title: text, url: z.url({ protocol: /^https$/ }) })).min(2),
  lexemeIds: z.array(id),
});

export type Lexeme = z.infer<typeof lexemeSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type LessonStep = z.infer<typeof lessonStepSchema>;
export type Scenario = z.infer<typeof scenarioSchema>;
export type CultureStory = z.infer<typeof cultureStorySchema>;
