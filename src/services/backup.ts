import { z } from 'zod';
import { ACTIVITY_KINDS } from '@/engine/progress';
import type { ProgressData } from './repository';

// Zod's compiled mode uses new Function, which the Content Security Policy blocks.
z.config({ jitless: true });

const activitySchema = z.strictObject({
  id: z.string().min(1).max(100),
  kind: z.enum(ACTIVITY_KINDS),
  refId: z.string().max(200),
  xp: z.int().min(0).max(1_000_000),
  day: z.iso.date(),
  at: z.int().nonnegative(),
});

const cardSchema = z.strictObject({
  lexemeId: z.string().min(1).max(200),
  ease: z.number().min(1.3).max(5),
  intervalDays: z.number().nonnegative(),
  reps: z.int().nonnegative(),
  lapses: z.int().nonnegative(),
  dueAt: z.int().nonnegative(),
  missed: z.boolean().optional(),
});

const backupSchema = z.strictObject({
  app: z.literal('vietlearn-pro'),
  version: z.literal(1),
  exportedAt: z.iso.datetime(),
  activities: z.array(activitySchema).max(200_000),
  cards: z.array(cardSchema).max(20_000),
  legacyWords: z.array(z.string().max(200)).max(2_000),
});
export type Backup = z.infer<typeof backupSchema>;

export const MAX_BACKUP_BYTES = 20 * 1024 * 1024;

export function toBackup(data: ProgressData, now: Date): Backup {
  return { app: 'vietlearn-pro', version: 1, exportedAt: now.toISOString(), ...data };
}

/** A progress file is untrusted input: anything unexpected rejects the whole file. */
export function parseBackup(json: string): ProgressData | null {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return null;
  }
  const result = backupSchema.safeParse(raw);
  if (!result.success) return null;
  const { activities, cards, legacyWords } = result.data;
  return { activities, cards, legacyWords };
}
