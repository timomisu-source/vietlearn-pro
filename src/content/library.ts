import clips from './data/clips.json';
import episodes from './data/episodes.json';
import readings from './data/readings.json';
import sentences from './data/sentences.json';
import vocab from './data/vocab.json';
import phrases from './data/phrases.json';
import proverbs from './data/proverbs.json';
import stories from './data/stories.json';
import talk from './data/talk.json';
import words from './data/words.json';

export interface Word {
  id: string;
  text: string;
  en: string;
}

export interface Phrase {
  id: string;
  group: string;
  north: string;
  south: string;
  en: string;
  literal: string;
  note: string;
}

export interface Proverb {
  id: string;
  text: string;
  literal: string;
  meaning: string;
}

export interface Story {
  id: string;
  title: string;
  place: string;
  topic: StoryTopic;
  /** For the history timeline. Negative means BCE. */
  year?: number;
  /** War and hardship: told quietly, and kept out of games. */
  solemn?: boolean;
  /** How different people remember the same events. */
  perspectives?: readonly { who: string; body: string }[];
  minutes: number;
  teaser: string;
  body: readonly string[];
  words: readonly Word[];
  /** The first option is the right one. The page shuffles them. */
  check: { question: string; options: readonly string[]; why: string };
  sources: readonly { name: string; url: string }[];
}

export const WORDS: readonly Word[] = words;
export const PHRASES: readonly Phrase[] = phrases;
export const PROVERBS: readonly Proverb[] = proverbs;
export const STORIES: readonly Story[] = stories as readonly Story[];

/** Recorded clips that passed the checks in tools/audio, by path, with length in milliseconds. */
export const CLIPS: Readonly<Record<string, number>> = clips;

export interface VocabWord extends Word {
  south?: string;
  topic: string;
  level: string;
}
export interface Chunk {
  vi: string;
  en: string;
}
export interface Sentence {
  id: string;
  level: string;
  parts: readonly Chunk[];
  en: string;
  /** Other word orders that are just as natural. */
  also?: readonly string[];
}
export interface Question {
  question: string;
  /** The first option is the right one. */
  options: readonly string[];
  why: string;
}
export interface Reading {
  id: string;
  level: string;
  title: string;
  heading: string;
  sentences: readonly { id: string; parts: readonly Chunk[]; en: string }[];
  questions: readonly Question[];
}
export interface Episode {
  id: string;
  level: string;
  title: string;
  heading: string;
  summary: string;
  lines: readonly { id: string; speaker: 'f' | 'm'; vi: string; en: string }[];
  questions: readonly Question[];
}

export interface Reply {
  vi: string;
  en: string;
  /** The right reply has an id and a recording. The others say why they miss. */
  id?: string;
  why?: string;
}
export interface Scenario {
  id: string;
  level: string;
  theme: string;
  title: string;
  heading: string;
  speaker: 'f' | 'm';
  setting: string;
  turns: readonly { id: string; vi: string; en: string; replies: readonly Reply[] }[];
}
export const SCENARIOS: readonly Scenario[] = talk as readonly Scenario[];

export const VOCAB: readonly VocabWord[] = vocab.words;
export const SENTENCES: readonly Sentence[] = sentences;
export const READINGS: readonly Reading[] = readings;
export const EPISODES: readonly Episode[] = episodes as readonly Episode[];
export const sentenceText = (parts: readonly Chunk[]): string => parts.map((p) => p.vi).join(' ');

export const STORY_TOPICS = [
  { id: 'food', title: 'Food' },
  { id: 'history', title: 'History' },
  { id: 'life', title: 'Life and tradition' },
  { id: 'today', title: 'Vietnam today' },
] as const;
export type StoryTopic = (typeof STORY_TOPICS)[number]['id'];

export const PHRASE_GROUPS = [
  { id: 'meet', title: 'Meeting people' },
  { id: 'eat', title: 'Eating and drinking' },
  { id: 'around', title: 'Getting around' },
  { id: 'help', title: 'When you’re stuck' },
] as const;
export type PhraseGroup = (typeof PHRASE_GROUPS)[number]['id'];

/** First day of Tết in Vietnam, which can differ from Lunar New Year in China. */
export const TET_DAYS = [
  { date: '2027-02-06', animal: 'Goat' },
  { date: '2028-01-26', animal: 'Monkey' },
  { date: '2029-02-13', animal: 'Rooster' },
] as const;
