import { localDay, type Activity } from '@/engine/progress';

/** The old app gave every new user these before they had done anything. */
const SEEDED_XP = 120;
const SEEDED_WORDS = new Set(['Xin chào', 'Cảm ơn', 'Không', 'Được', 'Tôi']);

export interface LegacyProgress {
  activity: Activity | null;
  words: string[];
}

function read(storage: Pick<Storage, 'getItem'>, key: string): unknown {
  try {
    return JSON.parse(storage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

/** Reads progress left by the old app. The old keys are never changed or removed. */
export function readLegacyProgress(storage: Pick<Storage, 'getItem'>, now: Date): LegacyProgress | null {
  const xp = read(storage, 'vl_xp');
  const mastered = read(storage, 'vl_mastered');
  const earned = typeof xp === 'number' && Number.isFinite(xp) ? Math.max(0, Math.min(Math.floor(xp) - SEEDED_XP, 1_000_000)) : 0;
  const words = Array.isArray(mastered)
    ? [...new Set(mastered.filter((w): w is string => typeof w === 'string' && w.length <= 200 && !SEEDED_WORDS.has(w)))]
    : [];
  if (earned === 0 && words.length === 0) return null;
  return {
    activity: earned
      ? { id: 'legacy-import', kind: 'imported', refId: 'legacy', xp: earned, day: localDay(now), at: now.getTime() }
      : null,
    words: words.slice(0, 2_000),
  };
}
