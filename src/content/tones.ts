import type { Dialect, Tone } from './types';

/** Time from 0 to 1, then pitch from 1 (low) to 5 (high). */
export type PitchPoint = readonly [time: number, pitch: number];

export interface Contour {
  points: readonly PitchPoint[];
  /** Moment the voice catches, as in Hanoi ngã. */
  breakAt?: number;
  /** Length relative to a normal syllable. */
  length: number;
  chao: string;
  how: string;
}

export interface ToneInfo {
  id: Tone;
  name: string;
  mark: string;
  example: string;
  meaning: Record<Dialect, string>;
  feel: string;
  mnemonic: string;
  contour: Record<Dialect, Contour>;
}

const southernHoiNga: Contour = {
  points: [[0, 2], [0.4, 1], [1, 4]],
  length: 1.15,
  chao: '214',
  how: 'Dips low, then climbs. Saigon speakers use this same shape for both hỏi and ngã.',
};

export const TONE_INFO: readonly ToneInfo[] = [
  {
    id: 'ngang', name: 'Ngang', mark: 'no mark', example: 'ma',
    meaning: { north: 'ghost', south: 'ghost' },
    feel: 'Level', mnemonic: 'A calm lake: your voice stays flat and steady.',
    contour: {
      north: { points: [[0, 3], [1, 3]], length: 1, chao: '33', how: 'Hold one steady pitch in the middle of your voice.' },
      south: { points: [[0, 4], [1, 4]], length: 1, chao: '44', how: 'Hold one steady pitch, a little higher than in Hanoi.' },
    },
  },
  {
    id: 'huyen', name: 'Huyền', mark: 'falling mark: à', example: 'mà',
    meaning: { north: 'but', south: 'but' },
    feel: 'Falling', mnemonic: 'A long sigh: let your voice sink.',
    contour: {
      north: { points: [[0, 2], [1, 1]], length: 1.1, chao: '21', how: 'Start low and let it sink, soft and breathy.' },
      south: { points: [[0, 3], [1, 1]], length: 1.1, chao: '31', how: 'Start in the middle and let it sink, in a clear voice.' },
    },
  },
  {
    id: 'sac', name: 'Sắc', mark: 'rising mark: á', example: 'má',
    meaning: { north: 'cheek', south: 'mum; also cheek' },
    feel: 'Rising', mnemonic: 'A surprised “what?”: your voice shoots up.',
    contour: {
      north: { points: [[0, 3], [0.35, 3.2], [1, 5]], length: 0.95, chao: '35', how: 'Climb from the middle to the top of your voice.' },
      south: { points: [[0, 3], [0.35, 3.2], [1, 5]], length: 0.95, chao: '35', how: 'Climb from the middle to the top of your voice.' },
    },
  },
  {
    id: 'hoi', name: 'Hỏi', mark: 'hook mark: ả', example: 'mả',
    meaning: { north: 'tomb', south: 'tomb' },
    feel: 'Dipping', mnemonic: 'A doubtful “reeally?”: down, then back up.',
    contour: {
      north: { points: [[0, 3], [0.5, 1], [1, 3]], length: 1.1, chao: '313', how: 'Dip down, then come partway back. In quick speech many people only fall.' },
      south: southernHoiNga,
    },
  },
  {
    id: 'nga', name: 'Ngã', mark: 'wavy mark: ã', example: 'mã',
    meaning: { north: 'code; horse (in compounds)', south: 'code; horse (in compounds)' },
    feel: 'Broken rise', mnemonic: 'A voice that trips, catches itself, then jumps up.',
    contour: {
      north: { points: [[0, 3], [0.45, 2.6], [0.55, 3.6], [1, 5]], breakAt: 0.5, length: 1.05, chao: '3ˀ5', how: 'Start to rise, catch your voice for an instant, then jump high.' },
      south: southernHoiNga,
    },
  },
  {
    id: 'nang', name: 'Nặng', mark: 'dot below: ạ', example: 'mạ',
    meaning: { north: 'rice seedling', south: 'rice seedling' },
    feel: 'Heavy', mnemonic: 'A dropped stone: low and heavy.',
    contour: {
      north: { points: [[0, 2], [1, 1]], length: 0.5, chao: '21, cut short', how: 'Drop low and stop suddenly, as if the sound were cut off.' },
      south: { points: [[0, 2], [0.5, 1], [1, 2]], length: 1, chao: '212', how: 'Sink low, stay heavy, then lift very slightly at the end.' },
    },
  },
];
