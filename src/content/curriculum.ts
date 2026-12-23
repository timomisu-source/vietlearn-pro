import type { Level } from './types';

export interface LevelPlan {
  level: Level;
  stop: string;
  lat: number;
  lon: number;
  title: string;
  canDo: string;
  lessons: number;
}

/** The learning path follows the real shape of the country, north to south. */
export const LEVEL_PLANS: readonly LevelPlan[] = [
  { level: 'A0', stop: 'Hà Nội', lat: 21.03, lon: 105.85, title: 'First sounds', canDo: 'Hear the tones, read a syllable aloud, greet people and order a coffee.', lessons: 12 },
  { level: 'A1', stop: 'Ninh Bình', lat: 20.25, lon: 105.97, title: 'Getting by', canDo: 'Handle prices, times, family and simple everyday exchanges.', lessons: 12 },
  { level: 'A2', stop: 'Huế', lat: 16.46, lon: 107.59, title: 'Out and about', canDo: 'Bargain, ask for directions, travel and describe things.', lessons: 12 },
  { level: 'B1', stop: 'Hội An', lat: 15.88, lon: 108.33, title: 'Telling stories', canDo: 'Tell a story, give reasons and talk about work.', lessons: 10 },
  { level: 'B2', stop: 'Đà Lạt', lat: 11.94, lon: 108.44, title: 'Taking a view', canDo: 'Follow the news, use idioms and argue a point.', lessons: 10 },
  { level: 'C1', stop: 'Sài Gòn', lat: 10.78, lon: 106.7, title: 'Nuance', canDo: 'Debate with care and shift between formal and casual speech.', lessons: 8 },
  { level: 'C2', stop: 'Cà Mau', lat: 9.18, lon: 105.15, title: 'Between the lines', canDo: 'Read literature and catch irony, allusion and subtext.', lessons: 6 },
];

export const A0_LESSONS: readonly string[] = [
  'How Vietnamese sounds',
  'Two tones: ngang and huyền',
  'Two more: sắc and nặng',
  'Hỏi and ngã, and why Saigon merges them',
  'The vowels',
  'Consonants, and đ or d',
  'Building a syllable',
  'Hello and thank you',
  'Anh, chị, em',
  'Tôi, bạn, and saying who you are',
  'Numbers from 0 to 10',
  'Order a coffee',
];
