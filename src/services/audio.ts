import type { Contour } from '@/content/tones';

/** What the learner actually heard, so the interface never claims more than it played. */
export type SpeechResult = 'spoken' | 'no-voice' | 'failed';

export function pickVietnameseVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const vietnamese = voices.filter((v) => /^vi(?:[-_]|$)/i.test(v.lang));
  return vietnamese.find((v) => /natural|neural|premium|enhanced/i.test(v.name)) ?? vietnamese[0] ?? null;
}

const speech = (): SpeechSynthesis | null =>
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

export function vietnameseVoice(): SpeechSynthesisVoice | null {
  return pickVietnameseVoice(speech()?.getVoices() ?? []);
}

/** Browsers load voices late, so callers subscribe instead of checking once. */
export function onVoicesChanged(listener: () => void): () => void {
  const synth = speech();
  synth?.addEventListener('voiceschanged', listener);
  return () => synth?.removeEventListener('voiceschanged', listener);
}

/** Speaks only with a Vietnamese voice. An English voice would teach the wrong sounds. */
export function speak(text: string, rate = 0.8): Promise<SpeechResult> {
  const synth = speech();
  const voice = vietnameseVoice();
  if (!synth || !voice) return Promise.resolve('no-voice');
  stopAudio();
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = rate;
    // Some browsers never fire "end", which would leave a button stuck.
    const timer = setTimeout(() => resolve('failed'), 10_000);
    const finish = (result: SpeechResult) => {
      clearTimeout(timer);
      resolve(result);
    };
    utterance.onend = () => finish('spoken');
    utterance.onerror = () => finish('failed');
    synth.speak(utterance);
  });
}

/** Pitch level 1 to 5 as a frequency, spread over ten semitones around a mid voice. */
export function pitchToHz(level: number): number {
  return 150 * 2 ** (((level - 3) * 2.5) / 12);
}

let context: AudioContext | null = null;
let playing: OscillatorNode[] = [];

export function stopAudio(): void {
  speech()?.cancel();
  for (const node of playing) node.stop();
  playing = [];
}

/** Hums the shape of a tone. Works on every device, with no voice installed. */
export async function hum(contour: Contour): Promise<boolean> {
  try {
    context ??= new AudioContext();
    await context.resume();
    stopAudio();
    const start = context.currentTime + 0.03;
    const length = 0.6 * contour.length;
    const gain = context.createGain();
    gain.connect(context.destination);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.22, start + 0.03);
    if (contour.breakAt !== undefined) {
      const at = start + length * contour.breakAt;
      gain.gain.setValueAtTime(0.22, at - 0.04);
      gain.gain.linearRampToValueAtTime(0.004, at - 0.01);
      gain.gain.setValueAtTime(0.004, at + 0.01);
      gain.gain.linearRampToValueAtTime(0.22, at + 0.04);
    }
    gain.gain.setValueAtTime(0.22, start + length - 0.05);
    gain.gain.linearRampToValueAtTime(0, start + length);

    // A few harmonics make a hum rather than a test beep.
    playing = [1, 2, 3].map((harmonic) => {
      const oscillator = (context as AudioContext).createOscillator();
      const level = (context as AudioContext).createGain();
      level.gain.value = 1 / harmonic ** 1.6;
      contour.points.forEach(([time, pitch], i) => {
        const hz = pitchToHz(pitch) * harmonic;
        if (i === 0) oscillator.frequency.setValueAtTime(hz, start);
        else oscillator.frequency.exponentialRampToValueAtTime(hz, start + time * length);
      });
      oscillator.connect(level).connect(gain);
      oscillator.start(start);
      oscillator.stop(start + length + 0.02);
      return oscillator;
    });
    const last = playing.at(-1);
    await new Promise<void>((resolve) => {
      if (last) last.onended = () => resolve();
      else resolve();
    });
    return true;
  } catch {
    return false;
  }
}
