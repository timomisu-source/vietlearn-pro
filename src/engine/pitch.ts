/** Finds the pitch of a voice recording, on this device, to compare two tone shapes. */

/** One window's pitch in Hz by autocorrelation, or 0 for silence and noise. */
export function pitchOf(window: Float32Array, rate: number): number {
  const minLag = Math.floor(rate / 450);
  const maxLag = Math.min(Math.ceil(rate / 70), window.length >> 1);
  let energy = 0;
  for (const x of window) energy += x * x;
  if (Math.sqrt(energy / window.length) < 0.015) return 0;
  const span = window.length - maxLag;
  const scores: number[] = [];
  let best = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let dot = 0, a = 0, b = 0;
    for (let i = 0; i < span; i++) {
      const x = window[i] ?? 0, y = window[i + lag] ?? 0;
      dot += x * y; a += x * x; b += y * y;
    }
    const score = dot / (Math.sqrt(a * b) || 1);
    scores.push(score);
    if (score > best) best = score;
  }
  if (best < 0.6) return 0;
  // The first strong peak, not the biggest, avoids reporting an octave too low.
  for (let i = 1; i < scores.length - 1; i++) {
    const s = scores[i] ?? 0;
    if (s >= best * 0.9 && s >= (scores[i - 1] ?? 0) && s >= (scores[i + 1] ?? 0)) return rate / (minLag + i);
  }
  return 0;
}

export const POINTS = 24;

/**
 * A recording's tone shape: semitones around its own middle, at even steps.
 * Comparing around the middle means a deep voice and a high voice can match.
 */
export function contourOf(samples: Float32Array, rate: number): number[] | null {
  const size = Math.round(rate * 0.04);
  const step = Math.round(rate * 0.01);
  const voiced: number[] = [];
  for (let at = 0; at + size <= samples.length; at += step) {
    const hz = pitchOf(samples.subarray(at, at + size), rate);
    if (hz) voiced.push(12 * Math.log2(hz));
  }
  if (voiced.length < 6) return null;
  const middle = [...voiced].sort((a, b) => a - b)[voiced.length >> 1] ?? 0;
  return Array.from({ length: POINTS }, (_, i) => {
    const at = (i / (POINTS - 1)) * (voiced.length - 1);
    const low = Math.floor(at);
    const from = voiced[low] ?? 0, to = voiced[low + 1] ?? from;
    return from + (to - from) * (at - low) - middle;
  });
}

/** 0 to 100: how close two shapes are, allowing for jitter. */
export function likeness(model: readonly number[], mine: readonly number[]): number {
  const gap = model.reduce((sum, x, i) => sum + Math.min(8, Math.abs(x - (mine[i] ?? 0))), 0) / model.length;
  return Math.round(Math.max(0, Math.min(100, 100 - Math.max(0, gap - 0.5) * 22)));
}
