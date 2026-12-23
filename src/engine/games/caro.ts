/** Cờ caro: five in a row. Vietnamese rules often forbid a win blocked at both ends; kept simple here. */
export const SIZE = 11;
export type Stone = 'x' | 'o';
export type Grid = readonly (Stone | null)[];
export const emptyGrid = (): Grid => Array.from({ length: SIZE * SIZE }, () => null);

const LINES = [[1, 0], [0, 1], [1, 1], [1, -1]] as const;

/** Length of the run through a square, and how many of its ends are open. */
function run(grid: Grid, index: number, stone: Stone, dx: number, dy: number): { length: number; open: number } {
  const x = index % SIZE, y = Math.floor(index / SIZE);
  let length = 1, open = 0;
  for (const sign of [1, -1]) {
    let nx = x + dx * sign, ny = y + dy * sign;
    while (nx >= 0 && nx < SIZE && ny >= 0 && ny < SIZE && grid[ny * SIZE + nx] === stone) {
      length += 1;
      nx += dx * sign;
      ny += dy * sign;
    }
    if (nx >= 0 && nx < SIZE && ny >= 0 && ny < SIZE && grid[ny * SIZE + nx] === null) open += 1;
  }
  return { length, open };
}

export const wins = (grid: Grid, index: number, stone: Stone): boolean => LINES.some(([dx, dy]) => run(grid, index, stone, dx, dy).length >= 5);

const worth = (length: number, open: number) => (length >= 5 ? 1e6 : open === 0 ? 0 : 10 ** length * (open === 2 ? 4 : 1));

/** Picks the square that helps itself most or blocks the other best. */
export function chooseSquare(grid: Grid, stone: Stone, random: () => number = Math.random): number {
  const rival: Stone = stone === 'x' ? 'o' : 'x';
  let best = -1, bestScore = -1;
  const centre = (SIZE - 1) / 2;
  grid.forEach((cell, i) => {
    if (cell) return;
    let score = random() - (Math.abs((i % SIZE) - centre) + Math.abs(Math.floor(i / SIZE) - centre)) / 10 + 3;
    for (const [dx, dy] of LINES) {
      const mine = run(grid, i, stone, dx, dy);
      const theirs = run(grid, i, rival, dx, dy);
      score += worth(mine.length, mine.open) * 1.1 + worth(theirs.length, theirs.open);
    }
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return best;
}
