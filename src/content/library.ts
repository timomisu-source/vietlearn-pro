import clips from './data/clips.json';
import phrases from './data/phrases.json';
import proverbs from './data/proverbs.json';
import stories from './data/stories.json';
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
  tag: string;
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
export const STORIES: readonly Story[] = stories;

/** Recorded clips that passed the checks in tools/audio, by path, with length in milliseconds. */
export const CLIPS: Readonly<Record<string, number>> = clips;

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
