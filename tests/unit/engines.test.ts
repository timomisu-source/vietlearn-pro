import { expect, it } from 'vitest';
import { LEXEMES } from '@/content/deck';
import { BADGES, bestStreak, monthProgress } from '@/engine/rewards';
import { chooseSquare, emptyGrid, wins, SIZE } from '@/engine/games/caro';
import * as quan from '@/engine/games/oanquan';
import * as xq from '@/engine/games/xiangqi';
import { numberToVietnamese, timeToVietnamese } from '@/engine/numbers';
import { contourOf, likeness } from '@/engine/pitch';
import { buildQuiz, sameText } from '@/engine/quiz';
import { afterAnswer, DAY_MS, dueCards, missedCards, newCard, schedule } from '@/engine/srs';

it('spaces a remembered card further each time, and brings a forgotten one back soon', () => {
  let card = newCard('v-me', 0);
  const gaps: number[] = [];
  for (let i = 0; i < 4; i++) {
    card = schedule(card, 'good', 0);
    gaps.push(card.intervalDays);
  }
  expect(gaps).toEqual([1, 6, 15, 38]);
  const lapsed = schedule(card, 'again', 1000);
  expect(lapsed).toMatchObject({ reps: 0, lapses: 1, missed: true });
  expect(lapsed.dueAt - 1000).toBeLessThan(DAY_MS);
});

it('records mistakes, and a right answer clears them without rushing other cards', () => {
  const missed = afterAnswer(undefined, 'v-me', false, 0);
  expect(missed && missedCards([missed])).toHaveLength(1);
  const fixed = missed && afterAnswer(missed, 'v-me', true, 1);
  expect(fixed?.missed).toBeUndefined();
  expect(fixed && afterAnswer(fixed, 'v-me', true, 2)).toBeNull();
  expect(dueCards([newCard('a', 5), newCard('b', 50)], 10).map((c) => c.lexemeId)).toEqual(['a']);
});

it('says numbers and times the Vietnamese way', () => {
  const cases: [number, string][] = [
    [0, 'không'], [15, 'mười lăm'], [21, 'hai mươi mốt'], [105, 'một trăm linh năm'], [250, 'hai trăm năm mươi'],
    [1005, 'một nghìn không trăm linh năm'], [2_000_000, 'hai triệu'],
  ];
  for (const [n, words] of cases) expect(numberToVietnamese(n)).toBe(words);
  expect(numberToVietnamese(1105, 'south')).toBe('một ngàn một trăm lẻ năm');
  expect(timeToVietnamese(7, 30)).toBe('bảy giờ rưỡi');
  expect(() => numberToVietnamese(-1)).toThrow();
});

it('builds a quiz of the asked size from the asked topics', () => {
  const quiz = buildQuiz(LEXEMES, ['food'], 5, 'medium', 'south');
  expect(quiz).toHaveLength(5);
  for (const q of quiz) {
    expect(q.item.topic).toBe('food');
    expect(new Set(q.options.map((o) => o.south)).size).toBe(4);
  }
  expect(sameText('Hoà bình!', 'hòa bình')).toBe(true);
  expect(sameText('ma', 'má')).toBe(false);
});

it('tells a rising voice from a falling one', () => {
  const tone = (from: number, to: number) => {
    const rate = 16_000;
    let phase = 0;
    return Float32Array.from({ length: rate / 2 }, (_, i) => {
      phase += (2 * Math.PI * (from + ((to - from) * i) / (rate / 2))) / rate;
      return 0.5 * Math.sin(phase);
    });
  };
  const rising = contourOf(tone(150, 260), 16_000);
  const falling = contourOf(tone(260, 150), 16_000);
  const deepRising = contourOf(tone(100, 173), 16_000);
  if (!rising || !falling || !deepRising) throw new Error('no pitch found');
  expect(likeness(rising, deepRising)).toBeGreaterThan(80);
  expect(likeness(rising, falling)).toBeLessThan(40);
  expect(contourOf(new Float32Array(8000), 16_000)).toBeNull();
});

it('keeps badges once earned and counts this month only', () => {
  const day = (d: string) => ({ id: d, kind: 'game' as const, refId: 'game:memory', xp: 5, day: d, at: 0 });
  const done = [day('2026-11-28'), day('2026-11-29'), day('2026-11-30'), day('2026-12-23')];
  expect(bestStreak(done)).toBe(3);
  expect(monthProgress(done, '2026-12-23').days).toBe(1);
  expect(BADGES.find((b) => b.id === 'streak3')?.count(done, [])).toBe(3);
});

it('plays five in a row and blocks an open four', () => {
  const grid = emptyGrid().slice();
  for (let x = 1; x <= 4; x++) grid[SIZE * 5 + x] = 'x';
  expect([SIZE * 5, SIZE * 5 + 5]).toContain(chooseSquare(grid, 'o', () => 0));
  grid[SIZE * 5 + 5] = 'x';
  expect(wins(grid, SIZE * 5 + 5, 'x')).toBe(true);
});

it('never loses or invents pebbles in ô ăn quan', () => {
  let board = quan.start();
  const total = (b: quan.Board) =>
    b.pebbles.reduce((a, c) => a + c, 0) + b.score[0] + b.score[1] + b.mandarins.filter(Boolean).length * quan.MANDARIN;
  const before = total(board);
  for (let turn = 0; turn < 40 && !quan.isOver(board); turn++) {
    const player = (turn % 2) as quan.Player;
    board = quan.refill(board, player);
    const move = quan.chooseMove(board, player, () => 0.5);
    if (move) board = quan.play(board, player, move.from, move.dir);
    expect(total(board)).toBe(before);
  }
});

it('opens cờ tướng with 44 legal moves and keeps the generals apart', () => {
  const board = xq.startBoard();
  expect(xq.allMoves(board, 'red')).toHaveLength(44);
  expect(xq.inCheck(board, 'red')).toBe(false);
  const bare: (xq.Piece | null)[] = Array.from({ length: 90 }, () => null);
  bare[4] = { kind: 'K', side: 'black' };
  bare[85] = { kind: 'K', side: 'red' };
  expect(xq.inCheck(bare, 'red')).toBe(true);
  expect(xq.chooseMove(board, 'black', () => 0)).not.toBeNull();
});
