/** Vietnamese numbers, with the small changes that catch learners out. */
import type { Dialect } from '@/content/types';

const DIGITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

/** 1 to 999. `after` means a bigger group came before, so zeros must be said. */
function group(n: number, after: boolean, dialect: Dialect): string[] {
  const hundreds = Math.floor(n / 100);
  const tens = Math.floor((n % 100) / 10);
  const units = n % 10;
  const words: string[] = [];
  if (hundreds || after) words.push(DIGITS[hundreds] ?? '', 'trăm');
  if (tens === 1) words.push('mười');
  else if (tens > 1) words.push(DIGITS[tens] ?? '', 'mươi');
  else if (units && (hundreds || after)) words.push(dialect === 'north' ? 'linh' : 'lẻ');
  if (units === 1 && tens > 1) words.push('mốt');
  else if (units === 5 && tens > 0) words.push('lăm');
  else if (units) words.push(DIGITS[units] ?? '');
  return words;
}

/** Whole numbers from 0 to 999,999,999. */
export function numberToVietnamese(value: number, dialect: Dialect = 'north'): string {
  if (!Number.isInteger(value) || value < 0 || value > 999_999_999) throw new RangeError(`Out of range: ${value}`);
  if (value === 0) return 'không';
  const millions = Math.floor(value / 1_000_000);
  const thousands = Math.floor((value % 1_000_000) / 1000);
  const rest = value % 1000;
  const words: string[] = [];
  if (millions) words.push(...group(millions, false, dialect), 'triệu');
  if (thousands) words.push(...group(thousands, millions > 0, dialect), dialect === 'north' ? 'nghìn' : 'ngàn');
  if (rest) words.push(...group(rest, millions > 0 || thousands > 0, dialect));
  return words.join(' ');
}

/** “bảy giờ rưỡi” for 7:30. Twelve-hour clock. */
export function timeToVietnamese(hour: number, minute: number): string {
  const h = `${numberToVietnamese(hour)} giờ`;
  if (minute === 0) return h;
  if (minute === 30) return `${h} rưỡi`;
  return `${h} ${numberToVietnamese(minute)} phút`;
}
