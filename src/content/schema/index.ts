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


export const lessonSchema = z.strictObject({
  id: z.string().regex(/^(a0|a1|a2|b1|b2|c1|c2)-\d{2}$/),
  level: levelSchema,
  title: text,
  canDo: text,
  hook: z.strictObject({ title: text, body: text }),
  words: z.array(z.strictObject({ id, text, en: text, south: text.optional() })).min(3),
  notes: z.array(z.strictObject({ title: text, body: text })).min(1),
  checks: z.array(z.strictObject({ prompt: text, options: z.array(text).length(3), why: text })).min(3),
  builds: z.array(z.strictObject({ id, en: text, parts: z.array(text).min(2), also: z.array(z.string()).optional(), why: text })).min(1),
  recap: text,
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
export type Scenario = z.infer<typeof scenarioSchema>;
export type CultureStory = z.infer<typeof cultureStorySchema>;
