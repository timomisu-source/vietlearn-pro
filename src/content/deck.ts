/** Everything that can become a flashcard, looked up by id. */
import { LESSONS } from './lessons';
import type { Dialect } from './types';
import { PHRASES, STORIES, VOCAB, WORDS } from './library';

export interface Lexeme {
  id: string;
  en: string;
  /** Southern form where it differs from the northern one. */
  north: string;
  south: string;
  topic: string;
}

export const LEXEMES: readonly Lexeme[] = [
  ...VOCAB.map((w) => ({ id: w.id, en: w.en, north: w.text, south: w.south ?? w.text, topic: w.topic })),
  ...PHRASES.map((p) => ({ id: p.id, en: p.en, north: p.north, south: p.south, topic: 'phrases' })),
  ...STORIES.flatMap((s) => s.words.map((w) => ({ id: w.id, en: w.en, north: w.text, south: w.text, topic: 'culture' }))),
  ...LESSONS.flatMap((l) => l.words.map((w) => ({ id: w.id, en: w.en, north: w.text, south: w.south ?? w.text, topic: 'lessons' }))),
  ...WORDS.map((w) => ({ id: w.id, en: w.en, north: w.text, south: w.text, topic: 'tones' })),
];

const byId = new Map(LEXEMES.map((l) => [l.id, l]));
export const lexeme = (id: string): Lexeme | undefined => byId.get(id);
export const textOf = (item: Lexeme, dialect: Dialect): string => item[dialect];

export const DECK_TOPICS = [
  { id: 'people', title: 'People and family' }, { id: 'food', title: 'Food' }, { id: 'drinks', title: 'Drinks and the table' },
  { id: 'numbers', title: 'Numbers' }, { id: 'time', title: 'Time' }, { id: 'places', title: 'Places' },
  { id: 'travel', title: 'Getting around' }, { id: 'shopping', title: 'Shopping' }, { id: 'verbs', title: 'Everyday verbs' },
  { id: 'describe', title: 'Describing things' }, { id: 'nature', title: 'Nature and animals' }, { id: 'phrases', title: 'First phrases' },
  { id: 'culture', title: 'Words from stories' }, { id: 'lessons', title: 'Words from lessons' }, { id: 'tones', title: 'Tone words' },
] as const;
