/**
 * Ô ăn quan. Twelve squares in a loop: 0–4 are yours, 5 is a mandarin's square,
 * 6–10 are the other side's, 11 is the second mandarin's square.
 */
export type Player = 0 | 1;
export interface Board {
  /** Pebbles in each square. */
  pebbles: readonly number[];
  /** Whether each mandarin (squares 5 and 11) is still on the board. */
  mandarins: readonly [boolean, boolean];
  score: readonly [number, number];
}
export const MANDARIN = 10;
export const ownSquares = (player: Player): number[] => (player === 0 ? [0, 1, 2, 3, 4] : [6, 7, 8, 9, 10]);

export const start = (): Board => ({ pebbles: [5, 5, 5, 5, 5, 0, 5, 5, 5, 5, 5, 0], mandarins: [true, true], score: [0, 0] });

const hasMandarin = (b: Board, i: number) => (i === 5 && b.mandarins[0]) || (i === 11 && b.mandarins[1]);
const step = (i: number, dir: 1 | -1) => (i + dir + 12) % 12;

/** Sow from one of your squares, carry on while you can, then capture. */
export function play(board: Board, player: Player, from: number, dir: 1 | -1): Board {
  if (!ownSquares(player).includes(from) || !board.pebbles[from]) return board;
  const pebbles = board.pebbles.slice();
  const mandarins: [boolean, boolean] = [...board.mandarins];
  const score: [number, number] = [...board.score];
  let at = from;
  let hand = pebbles[from] ?? 0;
  pebbles[from] = 0;
  for (let turns = 0; turns < 500; turns++) {
    while (hand > 0) {
      at = step(at, dir);
      pebbles[at] = (pebbles[at] ?? 0) + 1;
      hand -= 1;
    }
    const next = step(at, dir);
    // Next square holds pebbles and is not a mandarin's: pick them up and go on.
    if (next !== 5 && next !== 11 && pebbles[next]) {
      at = next;
      hand = pebbles[next] ?? 0;
      pebbles[next] = 0;
      continue;
    }
    break;
  }
  // An empty square followed by a full one captures it, and this can repeat.
  const full = (i: number) => (pebbles[i] ?? 0) > 0 || (i === 5 && mandarins[0]) || (i === 11 && mandarins[1]);
  let gap = step(at, dir);
  while (!full(gap) && full(step(gap, dir))) {
    const prize = step(gap, dir);
    let value = pebbles[prize] ?? 0;
    pebbles[prize] = 0;
    if (prize === 5 && mandarins[0]) { mandarins[0] = false; value += MANDARIN; }
    if (prize === 11 && mandarins[1]) { mandarins[1] = false; value += MANDARIN; }
    score[player] += value;
    gap = step(prize, dir);
  }
  return { pebbles, mandarins, score };
}

/** A side with nothing to move pays five pebbles back onto its squares. */
export function refill(board: Board, player: Player): Board {
  const mine = ownSquares(player);
  if (mine.some((i) => board.pebbles[i])) return board;
  const pebbles = board.pebbles.slice();
  for (const i of mine) pebbles[i] = 1;
  const score: [number, number] = [...board.score];
  score[player] -= 5;
  return { ...board, pebbles, score };
}

/** Over once both mandarins' squares are empty. */
export const isOver = (b: Board): boolean => !b.mandarins[0] && !b.mandarins[1] && !b.pebbles[5] && !b.pebbles[11];

/** Final totals: each side keeps what is left in its own squares. */
export const totals = (b: Board): [number, number] =>
  [0, 1].map((p) => b.score[p as Player] + ownSquares(p as Player).reduce((s, i) => s + (b.pebbles[i] ?? 0), 0)) as [number, number];

export function chooseMove(board: Board, player: Player, random: () => number = Math.random): { from: number; dir: 1 | -1 } | null {
  let best: { from: number; dir: 1 | -1 } | null = null;
  let bestScore = -Infinity;
  for (const from of ownSquares(player)) {
    if (!board.pebbles[from]) continue;
    for (const dir of [1, -1] as const) {
      const gain = play(board, player, from, dir).score[player] - board.score[player] + random();
      if (gain > bestScore) {
        bestScore = gain;
        best = { from, dir };
      }
    }
  }
  return best;
}
export { hasMandarin };
