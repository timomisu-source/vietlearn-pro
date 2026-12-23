/** Small sounds for taps and answers, made on the device so there is nothing to download. */
import { useSettings } from '@/app/settings';

export type Cue = 'tap' | 'right' | 'wrong' | 'win' | 'chime';

/** Notes as [frequency in Hz, start in seconds, length in seconds]. */
const CUES: Record<Cue, readonly (readonly [number, number, number])[]> = {
  tap: [[660, 0, 0.05]],
  right: [[660, 0, 0.1], [880, 0.09, 0.16]],
  wrong: [[220, 0, 0.14], [196, 0.12, 0.2]],
  win: [[523, 0, 0.12], [659, 0.1, 0.12], [784, 0.2, 0.12], [1047, 0.3, 0.3]],
  // Vietnam's pentatonic ring: do, re, sol, la.
  chime: [[587, 0, 0.5], [659, 0.12, 0.5], [880, 0.24, 0.6], [988, 0.36, 0.7]],
};

let context: AudioContext | null = null;

export function cue(name: Cue): void {
  if (!useSettings.getState().sounds || typeof AudioContext === 'undefined') return;
  try {
    context ??= new AudioContext();
    void context.resume();
    const now = context.currentTime;
    for (const [hz, start, length] of CUES[name]) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = name === 'wrong' ? 'triangle' : 'sine';
      oscillator.frequency.value = hz;
      gain.gain.setValueAtTime(name === 'tap' ? 0.04 : 0.1, now + start);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + length);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now + start);
      oscillator.stop(now + start + length);
    }
  } catch {
    // A sound is a nicety; a device that refuses one must not break the tap.
  }
}

/** One listener gives every tab the same tap sound. Listen buttons stay quiet so the word is clean. */
export function watchTaps(): () => void {
  const onClick = (event: MouseEvent) => {
    const target = event.target instanceof Element ? event.target.closest('button, a[href], input[type="radio"], input[type="checkbox"]') : null;
    if (!target || target.matches('[aria-disabled="true"], [data-quiet], [aria-label^="Hear"], [aria-label^="Play"]')) return;
    cue('tap');
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
