import { create } from 'zustand';
import { localDay, type Activity } from '@/engine/progress';
import { readLegacyProgress } from '@/services/legacy';
import { MemoryRepository, openRepository, type ProgressData, type ProgressRepository } from '@/services/repository';

interface ProgressStore extends ProgressData {
  status: 'loading' | 'ready';
  /** False when this browser refuses to save, so the interface can say so. */
  durable: boolean;
  importedFromOldApp: boolean;
  open: (repository?: ProgressRepository) => Promise<void>;
  record: (activity: Activity) => Promise<void>;
  replaceAll: (data: ProgressData) => Promise<void>;
  dismissImportNotice: () => void;
}

const MIGRATED_KEY = 'vlp-migrated';
let repository: ProgressRepository = new MemoryRepository();

export const useProgress = create<ProgressStore>()((set, get) => ({
  status: 'loading',
  durable: true,
  importedFromOldApp: false,
  activities: [],
  cards: [],
  legacyWords: [],

  open: async (custom) => {
    const opened = await openRepository(custom ? () => custom : undefined);
    repository = opened.repository;
    let data = opened.data;
    let imported = false;
    try {
      if (localStorage.getItem(MIGRATED_KEY) === null) {
        const legacy = readLegacyProgress(localStorage, new Date());
        if (legacy) {
          data = {
            ...data,
            activities: legacy.activity ? [...data.activities.filter((a) => a.id !== legacy.activity?.id), legacy.activity] : data.activities,
            legacyWords: [...new Set([...data.legacyWords, ...legacy.words])],
          };
          await repository.replaceAll(data);
          imported = true;
        }
        if (repository.durable) localStorage.setItem(MIGRATED_KEY, '1');
      }
    } catch {
      // The old keys are untouched, so the next visit tries again.
    }
    set({ ...data, durable: repository.durable, status: 'ready', importedFromOldApp: imported });
  },

  record: async (activity) => {
    set({ activities: [...get().activities.filter((a) => a.id !== activity.id), activity] });
    try {
      await repository.addActivity(activity);
    } catch {
      set({ durable: false });
    }
  },

  replaceAll: async (data) => {
    await repository.replaceAll(data);
    set(data);
  },

  dismissImportNotice: () => set({ importedFromOldApp: false }),
}));

/** Saves finished practice once per day, keeping the best result, so repeats can't farm XP. */
export async function award(kind: Activity['kind'], refId: string, xp: number): Promise<void> {
  const now = new Date();
  const day = localDay(now);
  const id = `${day}:${refId}`;
  const { activities, record } = useProgress.getState();
  if (activities.some((a) => a.id === id && a.xp >= xp)) return;
  await record({ id, kind, refId, xp, day, at: now.getTime() });
}
