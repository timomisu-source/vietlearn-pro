import Dexie, { type EntityTable } from 'dexie';
import type { Activity, SrsCard } from '@/engine/progress';

export interface ProgressData {
  activities: Activity[];
  cards: SrsCard[];
  /** Words mastered in the old app, linked to new cards as lessons are added. */
  legacyWords: string[];
}

/** The only door to saved progress, so a cloud version can replace it later. */
export interface ProgressRepository {
  /** False when progress will be lost on closing the page. */
  readonly durable: boolean;
  load(): Promise<ProgressData>;
  addActivity(activity: Activity): Promise<void>;
  putCards(cards: readonly SrsCard[]): Promise<void>;
  replaceAll(data: ProgressData): Promise<void>;
}

class ProgressDb extends Dexie {
  activities!: EntityTable<Activity, 'id'>;
  cards!: EntityTable<SrsCard, 'lexemeId'>;
  legacyWords!: EntityTable<{ word: string }, 'word'>;

  constructor(name: string) {
    super(name);
    this.version(1).stores({ activities: 'id, day', cards: 'lexemeId, dueAt', legacyWords: 'word' });
  }
}

export class IndexedDbRepository implements ProgressRepository {
  readonly durable = true;
  private readonly db: ProgressDb;

  constructor(name = 'vietlearn-pro') {
    this.db = new ProgressDb(name);
  }

  async load(): Promise<ProgressData> {
    const [activities, cards, legacy] = await Promise.all([
      this.db.activities.toArray(),
      this.db.cards.toArray(),
      this.db.legacyWords.toArray(),
    ]);
    return { activities, cards, legacyWords: legacy.map((row) => row.word) };
  }

  async addActivity(activity: Activity): Promise<void> {
    await this.db.activities.put(activity);
  }

  async putCards(cards: readonly SrsCard[]): Promise<void> {
    await this.db.cards.bulkPut([...cards]);
  }

  /** All or nothing: a failed import leaves the old progress in place. */
  async replaceAll(data: ProgressData): Promise<void> {
    const { activities, cards, legacyWords } = this.db;
    await this.db.transaction('rw', activities, cards, legacyWords, async () => {
      await Promise.all([activities.clear(), cards.clear(), legacyWords.clear()]);
      await activities.bulkPut(data.activities);
      await cards.bulkPut(data.cards);
      await legacyWords.bulkPut(data.legacyWords.map((word) => ({ word })));
    });
  }
}

export class MemoryRepository implements ProgressRepository {
  readonly durable = false;
  private data: ProgressData = { activities: [], cards: [], legacyWords: [] };

  load(): Promise<ProgressData> {
    return Promise.resolve(structuredClone(this.data));
  }
  addActivity(activity: Activity): Promise<void> {
    this.data.activities = [...this.data.activities.filter((a) => a.id !== activity.id), activity];
    return Promise.resolve();
  }
  putCards(cards: readonly SrsCard[]): Promise<void> {
    const ids = new Set(cards.map((c) => c.lexemeId));
    this.data.cards = [...this.data.cards.filter((c) => !ids.has(c.lexemeId)), ...cards];
    return Promise.resolve();
  }
  replaceAll(data: ProgressData): Promise<void> {
    this.data = structuredClone(data);
    return Promise.resolve();
  }
}

/** Private windows and full disks can refuse IndexedDB; the app must still run. */
export async function openRepository(
  primary: () => ProgressRepository = () => new IndexedDbRepository(),
): Promise<{ repository: ProgressRepository; data: ProgressData }> {
  try {
    const repository = primary();
    return { repository, data: await repository.load() };
  } catch {
    const repository = new MemoryRepository();
    return { repository, data: await repository.load() };
  }
}
