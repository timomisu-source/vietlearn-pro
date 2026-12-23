import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { DIALECTS, LEVELS, type Dialect, type Level } from '@/content/types';

const THEMES = ['system', 'light', 'dark'] as const;
const MOTIONS = ['full', 'calm'] as const;
const MINUTES = [5, 10, 20] as const;
const REASONS = ['family', 'travel', 'living', 'work', 'curious'] as const;

export interface Settings {
  onboarded: boolean;
  dialect: Dialect;
  theme: (typeof THEMES)[number];
  /** 'calm' stops the background movement, whatever the device setting is. */
  motion: (typeof MOTIONS)[number];
  dailyMinutes: (typeof MINUTES)[number];
  startLevel: Level;
  reason: (typeof REASONS)[number] | null;
  /** Tap and answer sounds. Spoken Vietnamese is not affected. */
  sounds: boolean;
}

interface SettingsStore extends Settings {
  update: (patch: Partial<Settings>) => void;
}

/** A damaged or edited value falls back to its default instead of breaking the app. */
function clean(saved: unknown): Settings {
  const from: Record<string, unknown> = typeof saved === 'object' && saved !== null ? { ...saved } : {};
  const pick = <T, D>(options: readonly T[], value: unknown, fallback: D): T | D =>
    options.find((option) => option === value) ?? fallback;
  return {
    onboarded: from.onboarded === true,
    dialect: pick(DIALECTS, from.dialect, 'south'),
    theme: pick(THEMES, from.theme, 'system'),
    motion: pick(MOTIONS, from.motion, 'full'),
    dailyMinutes: pick(MINUTES, from.dailyMinutes, 5),
    startLevel: pick(LEVELS, from.startLevel, 'A0'),
    reason: pick(REASONS, from.reason, null),
    sounds: from.sounds !== false,
  };
}

export const useSettings = create<SettingsStore>()(
  persist((set) => ({ ...clean(null), update: (patch) => set(patch) }), {
    name: 'vlp-settings',
    version: 1,
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => clean(state),
    merge: (saved, current) => ({ ...current, ...clean(saved) }),
  }),
);
