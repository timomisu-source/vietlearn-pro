import type { Tone } from '@/content/types';

const TONE_MARKS: Record<string, Tone> = {
  '\u0300': 'huyen',
  '\u0301': 'sac',
  '\u0309': 'hoi',
  '\u0303': 'nga',
  '\u0323': 'nang',
};
const TONE_MARK = /[\u0300\u0301\u0309\u0303\u0323]/g;

const ONSETS = [
  'ngh', 'ch', 'gh', 'gi', 'kh', 'ng', 'nh', 'ph', 'qu', 'th', 'tr',
  'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'r', 's', 't', 'v', 'x', '',
];

/** Every vowel group, with the final consonants that may follow it ('' means none). */
const RIMES: Record<string, string> = {
  a: ' c ch m n ng nh p t', ă: 'c m n ng p t', â: 'c m n ng p t',
  e: ' c m n ng p t', ê: ' ch m n nh p t', i: ' ch m n nh p t', y: ' t nh ch',
  o: ' c m n ng p t', ô: ' c m n ng p t', ơ: ' m n p t', u: ' c m n ng p t', ư: ' c n ng t m',
  ai: '', ao: '', au: '', ay: '', âu: '', ây: '', eo: '', êu: '', ia: '', iu: '',
  iê: 'c m n ng p t', iêu: '', yê: 'm n t ng', yêu: '', oa: ' c ch m n ng nh p t', oă: 'c m n ng t',
  oai: '', oay: '', oao: '', oe: ' n t', oeo: '', oi: '', ôi: '', ơi: '', oo: 'c ng',
  ua: '', uâ: 'n t ng', uây: '', uê: ' ch nh', ui: '', uô: 'c m n ng t', uôi: '', uơ: '',
  uy: ' ch nh t n p', uya: '', uyê: 'n t', uyu: '', ưa: '', ưi: '', ươ: 'c m n ng p t', ươi: '', ươu: '', ưu: '',
};
const LEGAL_RIMES = new Set(
  Object.entries(RIMES).flatMap(([vowel, finals]) => finals.split(' ').map((final) => vowel + final)),
);
const STOP_FINAL = /(?:c|ch|p|t)$/;

/** The tone written on one syllable. */
export function toneOf(syllable: string): Tone {
  const mark = syllable.normalize('NFD').match(TONE_MARK)?.[0];
  return (mark && TONE_MARKS[mark]) || 'ngang';
}

export function stripTone(syllable: string): string {
  return syllable.normalize('NFD').replace(TONE_MARK, '').normalize('NFC');
}

export function syllablesOf(phrase: string): string[] {
  return phrase.normalize('NFC').match(/\p{L}+/gu) ?? [];
}

export function tonesOf(phrase: string): Tone[] {
  return syllablesOf(phrase).map(toneOf);
}

/**
 * Whether a string could be a Vietnamese syllable. Catches typing slips such as
 * "ngướu" or a flat tone on "hoc", but cannot tell whether the word is the right one.
 */
export function isLegalSyllable(syllable: string): boolean {
  const lower = syllable.normalize('NFC').toLowerCase();
  if ((lower.normalize('NFD').match(TONE_MARK) ?? []).length > 1) return false;
  const base = stripTone(lower);
  if (STOP_FINAL.test(base) && !['sac', 'nang'].includes(toneOf(lower))) return false;
  if (base === 'gi') return true;
  return ONSETS.some((onset) => {
    if (!base.startsWith(onset)) return false;
    const rime = base.slice(onset.length);
    if (LEGAL_RIMES.has(rime)) return true;
    // In "giêng" and "gìn" the i belongs to both the onset and the vowel.
    return onset === 'gi' && LEGAL_RIMES.has('i' + rime);
  });
}

/** Problems in a Vietnamese string. `allow` lists loanwords and names, lowercase. */
export function lintVietnamese(phrase: string, allow: readonly string[] = []): string[] {
  const problems: string[] = [];
  if (phrase !== phrase.normalize('NFC')) problems.push('not Unicode NFC');
  for (const syllable of syllablesOf(phrase)) {
    if (!allow.includes(syllable.toLowerCase()) && !isLegalSyllable(syllable)) {
      problems.push(`"${syllable}" is not a possible Vietnamese syllable`);
    }
  }
  return problems;
}

const STARTERS = new Set(['tôi', 'em', 'anh', 'chị', 'bạn', 'hôm', 'ngày', 'mẹ', 'bố', 'chúng', 'trời', 'con', 'cái', 'món', 'cho', 'xin', 'ở', 'đây', 'đó', 'hãy', 'bây', 'sáng', 'tối', 'chiều', 'nhà', 'quán', 'mỗi', 'một']);

/** A tile with a capital would show it goes first, so ordinary words lose theirs. Names keep it. */
export const unmarked = (text: string): string =>
  STARTERS.has((text.split(' ')[0] ?? '').toLocaleLowerCase('vi')) ? text.charAt(0).toLocaleLowerCase('vi') + text.slice(1) : text;
