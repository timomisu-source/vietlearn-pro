import { expect, it } from 'vitest';
import { hum, pickVietnameseVoice, pitchToHz, speak } from '@/services/audio';
import { TONE_INFO } from '@/content/tones';

const voice = (name: string, lang: string) => ({ name, lang }) as SpeechSynthesisVoice;

it('only ever picks a Vietnamese voice', () => {
  expect(pickVietnameseVoice([voice('Samantha', 'en-US'), voice('Vira', 'vie-x')])).toBeNull();
  expect(pickVietnameseVoice([voice('Samantha', 'en-US'), voice('Linh', 'vi_VN')])?.name).toBe('Linh');
  expect(pickVietnameseVoice([voice('Basic', 'vi-VN'), voice('HoaiMy Natural', 'vi-VN')])?.name).toBe('HoaiMy Natural');
});

it('reports missing sound instead of throwing', async () => {
  expect(await speak('phở')).toBe('no-voice');
  const [tone] = TONE_INFO;
  expect(tone && (await hum(tone.contour.north))).toBe(false);
});

it('maps higher pitch levels to higher frequencies', () => {
  const hz = [1, 2, 3, 4, 5].map(pitchToHz);
  expect(hz).toEqual([...hz].sort((a, b) => a - b));
  expect(pitchToHz(3)).toBe(150);
});
