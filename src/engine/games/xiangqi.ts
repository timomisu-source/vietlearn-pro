/** Cờ tướng. The board is 9 wide and 10 tall; red plays from the bottom. */
export type Kind = 'K' | 'A' | 'E' | 'H' | 'R' | 'C' | 'P';
export type Side = 'red' | 'black';
export interface Piece { kind: Kind; side: Side }
export type Board = readonly (Piece | null)[];
export interface Move { from: number; to: number }

export const W = 9;
export const H = 10;
export const other = (side: Side): Side => (side === 'red' ? 'black' : 'red');
const at = (x: number, y: number) => y * W + x;
const inside = (x: number, y: number) => x >= 0 && x < W && y >= 0 && y < H;

export function startBoard(): Board {
  const board: (Piece | null)[] = Array.from({ length: W * H }, () => null);
  const back: Kind[] = ['R', 'H', 'E', 'A', 'K', 'A', 'E', 'H', 'R'];
  back.forEach((kind, x) => {
    board[at(x, 0)] = { kind, side: 'black' };
    board[at(x, 9)] = { kind, side: 'red' };
  });
  for (const x of [1, 7]) {
    board[at(x, 2)] = { kind: 'C', side: 'black' };
    board[at(x, 7)] = { kind: 'C', side: 'red' };
  }
  for (const x of [0, 2, 4, 6, 8]) {
    board[at(x, 3)] = { kind: 'P', side: 'black' };
    board[at(x, 6)] = { kind: 'P', side: 'red' };
  }
  return board;
}

const STRAIGHT = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
const DIAGONAL = [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const;

/** Moves a piece can make, before checking whether they leave its general in danger. */
function reach(board: Board, from: number): number[] {
  const piece = board[from];
  if (!piece) return [];
  const { kind, side } = piece;
  const x = from % W, y = Math.floor(from / W);
  const out: number[] = [];
  const add = (nx: number, ny: number) => {
    if (inside(nx, ny) && board[at(nx, ny)]?.side !== side) out.push(at(nx, ny));
  };
  const palace = (nx: number, ny: number) => nx >= 3 && nx <= 5 && (side === 'red' ? ny >= 7 : ny <= 2);
  const home = (ny: number) => (side === 'red' ? ny >= 5 : ny <= 4);
  const forward = side === 'red' ? -1 : 1;

  if (kind === 'K') for (const [dx, dy] of STRAIGHT) { if (palace(x + dx, y + dy)) add(x + dx, y + dy); }
  if (kind === 'A') for (const [dx, dy] of DIAGONAL) { if (palace(x + dx, y + dy)) add(x + dx, y + dy); }
  if (kind === 'E') {
    for (const [dx, dy] of DIAGONAL) {
      const nx = x + 2 * dx, ny = y + 2 * dy;
      if (inside(nx, ny) && home(ny) && !board[at(x + dx, y + dy)]) add(nx, ny);
    }
  }
  if (kind === 'H') {
    for (const [dx, dy] of STRAIGHT) {
      if (!inside(x + dx, y + dy) || board[at(x + dx, y + dy)]) continue;
      for (const side2 of [1, -1]) add(x + 2 * dx + (dy ? side2 : 0), y + 2 * dy + (dx ? side2 : 0));
    }
  }
  if (kind === 'R' || kind === 'C') {
    for (const [dx, dy] of STRAIGHT) {
      let jumped = false;
      for (let nx = x + dx, ny = y + dy; inside(nx, ny); nx += dx, ny += dy) {
        const target = board[at(nx, ny)];
        if (kind === 'R') {
          add(nx, ny);
          if (target) break;
        } else if (!jumped) {
          if (target) jumped = true;
          else add(nx, ny);
        } else if (target) {
          add(nx, ny);
          break;
        }
      }
    }
  }
  if (kind === 'P') {
    add(x, y + forward);
    if (!home(y)) {
      add(x - 1, y);
      add(x + 1, y);
    }
  }
  return out;
}

export function apply(board: Board, { from, to }: Move): Board {
  const next = board.slice();
  next[to] = next[from] ?? null;
  next[from] = null;
  return next;
}

/** In check if attacked, or if the two generals face each other with nothing between. */
export function inCheck(board: Board, side: Side): boolean {
  const king = board.findIndex((p) => p?.kind === 'K' && p.side === side);
  if (king < 0) return true;
  const x = king % W;
  const step = side === 'red' ? -W : W;
  for (let i = king + step; i >= 0 && i < board.length; i += step) {
    const p = board[i];
    if (!p) continue;
    if (p.kind === 'K' && i % W === x) return true;
    break;
  }
  return board.some((p, i) => p && p.side !== side && reach(board, i).includes(king));
}

export function movesFrom(board: Board, from: number): number[] {
  const piece = board[from];
  if (!piece) return [];
  return reach(board, from).filter((to) => !inCheck(apply(board, { from, to }), piece.side));
}

export const allMoves = (board: Board, side: Side): Move[] =>
  board.flatMap((p, from) => (p?.side === side ? movesFrom(board, from).map((to) => ({ from, to })) : []));

const VALUE: Record<Kind, number> = { K: 10_000, R: 90, C: 45, H: 40, E: 20, A: 20, P: 10 };

/** A modest opponent: takes what is safe to take, looking two moves ahead. */
export function chooseMove(board: Board, side: Side, random: () => number = Math.random): Move | null {
  const score = (b: Board) => b.reduce((sum, p) => sum + (p ? (p.side === side ? 1 : -1) * VALUE[p.kind] : 0), 0);
  let best: Move | null = null;
  let bestScore = -Infinity;
  for (const move of allMoves(board, side)) {
    const after = apply(board, move);
    const replies = allMoves(after, other(side));
    const worst = replies.length === 0 ? 100_000 : Math.min(...replies.map((r) => score(apply(after, r))));
    const total = worst + random() * 3;
    if (total > bestScore) {
      bestScore = total;
      best = move;
    }
  }
  return best;
}
