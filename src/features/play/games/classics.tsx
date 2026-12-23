/** Board games played in Vietnamese homes, against the computer. */
import { useEffect, useState } from 'react';
import { useSettings } from '@/app/settings';
import { Button, Vi } from '@/design/ui';
import { emptyGrid, chooseSquare, SIZE, wins, type Grid } from '@/engine/games/caro';
import * as quan from '@/engine/games/oanquan';
import * as xq from '@/engine/games/xiangqi';
import { numberToVietnamese } from '@/engine/numbers';
import { say } from '@/services/audio';
import { Tile, type GameProps } from './shared';

export function Caro({ onFinish }: GameProps) {
  const [grid, setGrid] = useState<Grid>(emptyGrid);
  const [over, setOver] = useState(false);
  const [turn, setTurn] = useState<'x' | 'o'>('x');
  const place = (i: number, stone: 'x' | 'o') => {
    const next = grid.slice();
    next[i] = stone;
    setGrid(next);
    if (wins(next, i, stone)) {
      setOver(true);
      onFinish(stone === 'x' ? { score: 1, message: 'Năm quân! Five in a row. You win.' } : { score: 0.2, message: 'The computer got five first. Block its threes early.' });
    } else if (next.every(Boolean)) {
      setOver(true);
      onFinish({ score: 0.5, message: 'Hòa. A draw.' });
    } else setTurn(stone === 'x' ? 'o' : 'x');
  };
  useEffect(() => {
    if (turn !== 'o' || over) return;
    const timer = setTimeout(() => place(chooseSquare(grid, 'o'), 'o'), 450);
    return () => clearTimeout(timer);
  });
  return (
    <div>
      <p role="status" className="mb-3 font-semibold">{over ? 'Game over' : turn === 'x' ? 'Your turn (you are ✕). Đến lượt bạn.' : 'Thinking…'}</p>
      <div className="grid w-full max-w-md gap-px rounded-lg bg-control p-px" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
        {grid.map((s, i) => (
          <button key={i} type="button" disabled={over || turn !== 'x' || !!s} onClick={() => place(i, 'x')}
            aria-label={`Row ${Math.floor(i / SIZE) + 1}, column ${(i % SIZE) + 1}: ${s === 'x' ? 'your mark' : s === 'o' ? 'computer' : 'empty'}`}
            className={`aspect-square bg-card text-lg font-bold leading-none ${s === 'x' ? 'text-lacquer' : 'text-jade'}`}>
            {s === 'x' ? '✕' : s === 'o' ? '◯' : ''}
          </button>
        ))}
      </div>
    </div>
  );
}

export function OAnQuan({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const [board, setBoard] = useState<quan.Board>(quan.start);
  const [picked, setPicked] = useState<number | null>(null);
  const [theirs, setTheirs] = useState(false);
  const [over, setOver] = useState(false);
  const [note, setNote] = useState('Pick one of your squares, then a direction.');
  const settle = (next: quan.Board) => {
    setBoard(next);
    if (!quan.isOver(next)) return false;
    setOver(true);
    const [me, them] = quan.totals(next);
    onFinish({ score: me > them ? 1 : me === them ? 0.5 : 0.2, message: `${me > them ? 'You win' : me === them ? 'A draw' : 'The computer wins'}: ${me} to ${them}.` });
    return true;
  };
  const move = (dir: 1 | -1) => {
    if (picked === null) return;
    const next = quan.play(board, 0, picked, dir);
    const got = next.score[0] - board.score[0];
    if (got) void say({ id: `number-${got}`, text: numberToVietnamese(Math.max(0, got), dialect), dialect });
    setNote(got ? `You captured ${numberToVietnamese(got, dialect)} (${got}).` : 'No capture this turn.');
    setPicked(null);
    if (!settle(next)) setTheirs(true);
  };
  useEffect(() => {
    if (!theirs || over) return;
    const timer = setTimeout(() => {
      const ready = quan.refill(board, 1);
      const choice = quan.chooseMove(ready, 1);
      const next = choice ? quan.play(ready, 1, choice.from, choice.dir) : ready;
      const got = next.score[1] - ready.score[1];
      setTheirs(false);
      if (got) setNote(`The computer captured ${got}.`);
      settle(quan.isOver(next) ? next : quan.refill(next, 0));
    }, 900);
    return () => clearTimeout(timer);
  });
  const square = (i: number) => {
    const count = board.pebbles[i] ?? 0;
    const mandarin = quan.hasMandarin(board, i);
    const mine = i < 5;
    return (
      <button key={i} type="button" disabled={!mine || theirs || over || !count} onClick={() => setPicked(i)} aria-pressed={picked === i}
        aria-label={`${i === 5 || i === 11 ? 'Mandarin square' : mine ? 'Your square' : 'Computer’s square'}: ${count} pebbles${mandarin ? ' and a mandarin' : ''}`}
        className={`flex min-h-20 flex-col items-center justify-center rounded-lg border-2 bg-card p-1 text-ink ${picked === i ? 'border-lacquer ring-2 ring-lacquer' : mine ? 'border-control' : 'border-line'}`}>
        {mandarin && <span aria-hidden="true" className="size-6 rounded-full bg-lacquer" />}
        <span className="font-display text-2xl font-bold">{count}</span>
        <Vi className="text-xs text-muted">{numberToVietnamese(Math.min(count, 999), dialect)}</Vi>
      </button>
    );
  };
  return (
    <div className="max-w-xl">
      <p className="mb-2 font-semibold">You {board.score[0]} · Computer {board.score[1]}</p>
      <div className="lacquer-panel grid grid-cols-7 gap-1.5 rounded-[2.5rem] p-3">
        <div className="row-span-2 grid">{square(11)}</div>
        {[10, 9, 8, 7, 6].map(square)}
        <div className="row-span-2 grid">{square(5)}</div>
        {[0, 1, 2, 3, 4].map(square)}
      </div>
      <p role="status" className="mt-3 min-h-6">{theirs ? 'The computer is sowing…' : note}</p>
      <div className="mt-2 flex gap-3">
        <Button disabled={picked === null} onClick={() => move(-1)}>← Sow left</Button>
        <Button disabled={picked === null} onClick={() => move(1)}>Sow right →</Button>
      </div>
      <details className="mt-4">
        <summary className="min-h-11 cursor-pointer py-2 font-semibold text-lacquer">How to play</summary>
        <p>Pick up all the pebbles in one of your five squares and drop them one by one. If the next square has pebbles, pick those up and carry on. When you stop before an empty square, you capture the square after it. A mandarin is worth 10. The game ends when both big squares are empty.</p>
      </details>
    </div>
  );
}

const NAMES: Record<xq.Kind, { red: string; black: string; vi: string; en: string }> = {
  K: { red: '帥', black: '將', vi: 'Tướng', en: 'General' }, A: { red: '仕', black: '士', vi: 'Sĩ', en: 'Advisor' },
  E: { red: '相', black: '象', vi: 'Tượng', en: 'Elephant' }, H: { red: '傌', black: '馬', vi: 'Mã', en: 'Horse' },
  R: { red: '俥', black: '車', vi: 'Xe', en: 'Chariot' }, C: { red: '炮', black: '砲', vi: 'Pháo', en: 'Cannon' },
  P: { red: '兵', black: '卒', vi: 'Tốt', en: 'Soldier' },
};

export function Xiangqi({ onFinish }: GameProps) {
  const [board, setBoard] = useState<xq.Board>(xq.startBoard);
  const [picked, setPicked] = useState<number | null>(null);
  const [theirs, setTheirs] = useState(false);
  const [over, setOver] = useState(false);
  const targets = picked === null ? [] : xq.movesFrom(board, picked);

  const settle = (next: xq.Board, side: xq.Side) => {
    setBoard(next);
    if (xq.allMoves(next, xq.other(side)).length) return false;
    setOver(true);
    onFinish(side === 'red' ? { score: 1, message: 'Chiếu bí! Checkmate. You win.' } : { score: 0.2, message: 'The computer has checkmated you. Try again.' });
    return true;
  };
  const tap = (i: number) => {
    if (theirs || over) return;
    if (picked !== null && targets.includes(i)) {
      setPicked(null);
      if (!settle(xq.apply(board, { from: picked, to: i }), 'red')) setTheirs(true);
    } else setPicked(board[i]?.side === 'red' ? i : null);
  };
  useEffect(() => {
    if (!theirs || over) return;
    const timer = setTimeout(() => {
      const move = xq.chooseMove(board, 'black');
      setTheirs(false);
      if (move) settle(xq.apply(board, move), 'black');
    }, 350);
    return () => clearTimeout(timer);
  });
  const chosen = picked === null ? null : board[picked];
  return (
    <div>
      <p role="status" className="mb-3 font-semibold">
        {over ? 'Game over' : theirs ? 'Thinking…' : xq.inCheck(board, 'red') ? 'Chiếu! Your general is in check.' : chosen ? `${NAMES[chosen.kind].vi}: ${NAMES[chosen.kind].en}` : 'Your turn: you play red.'}
      </p>
      <div className="grid w-full max-w-md grid-cols-9 rounded-xl border border-control bg-[#e9c98b] p-1">
        {board.map((piece, i) => (
          <button key={i} type="button" onClick={() => tap(i)}
            aria-label={`Row ${Math.floor(i / 9) + 1}, column ${(i % 9) + 1}: ${piece ? `${piece.side} ${NAMES[piece.kind].en}` : 'empty'}${targets.includes(i) ? ', can move here' : ''}`}
            className={`relative aspect-square ${Math.floor(i / 9) === 4 ? 'border-b-4 border-[#4f8fa8]' : ''}`}>
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-[#7a5a2a]/60" />
            <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-[#7a5a2a]/60" />
            {piece && (
              <span lang="zh-Hant" className={`absolute inset-[6%] grid place-items-center rounded-full border-2 bg-[#fff6e0] text-[clamp(0.9rem,4.6vw,1.4rem)] font-bold ${piece.side === 'red' ? 'border-[#a3212b] text-[#a3212b]' : 'border-[#222] text-[#222]'} ${picked === i ? 'ring-4 ring-jade' : ''}`}>
                {NAMES[piece.kind][piece.side]}
              </span>
            )}
            {targets.includes(i) && <span aria-hidden="true" className={`absolute inset-[34%] rounded-full bg-jade ${piece ? 'opacity-80' : ''}`} />}
          </button>
        ))}
      </div>
      <details className="mt-4 max-w-md">
        <summary className="min-h-11 cursor-pointer py-2 font-semibold text-lacquer">The pieces</summary>
        <ul>{(Object.keys(NAMES) as xq.Kind[]).map((k) => <li key={k}><span lang="zh-Hant">{NAMES[k].red}</span> <Vi className="font-semibold">{NAMES[k].vi}</Vi>, {NAMES[k].en.toLowerCase()}</li>)}</ul>
      </details>
    </div>
  );
}

const FACES = [['bầu', '🍐', 'gourd'], ['cua', '🦀', 'crab'], ['tôm', '🦐', 'prawn'], ['cá', '🐟', 'fish'], ['gà', '🐓', 'rooster'], ['nai', '🦌', 'deer']] as const;
const roll = () => Math.floor(Math.random() * 6);

/** The Tết dice game, played with paper points: hear what comes up. */
export function BauCua({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const [points, setPoints] = useState(10);
  const [round, setRound] = useState(0);
  const [dice, setDice] = useState<number[]>([]);
  const [note, setNote] = useState('Choose a picture, then shake.');
  const [pick, setPick] = useState<number | null>(null);
  const shake = () => {
    if (pick === null || round >= 6) return;
    const next = [roll(), roll(), roll()];
    const hits = next.filter((d) => d === pick).length;
    const total = points + (hits || -1);
    setDice(next);
    setPoints(total);
    setRound(round + 1);
    const name = (d: number) => FACES[d]?.[0] ?? '';
    const names = next.map(name).join(', ');
    setNote(`${names}. ${hits ? `${hits} × ${name(pick)}!` : `No ${name(pick)} this time.`}`);
    // One recorded clip per face, played one after another.
    next.forEach((d, i) => window.setTimeout(() => void say({ id: `baucua-${d}`, text: name(d), dialect }), i * 900));
    if (round + 1 === 6 || total <= 0) onFinish({ score: Math.min(1, total / 12), message: `You finished with ${total} paper points.` });
  };
  return (
    <div className="max-w-md">
      <p className="font-semibold">Points: {points} · Shake {Math.min(round + 1, 6)} of 6</p>
      <div aria-hidden="true" className="lacquer-panel my-3 flex min-h-24 items-center justify-center gap-4 rounded-2xl text-5xl">
        {dice.length ? dice.map((d, i) => <span key={`${round}-${i}`} className="flip-in">{FACES[d]?.[1]}</span>) : '🎲🎲🎲'}
      </div>
      <p role="status" className="mb-3">{note}</p>
      <div className="grid grid-cols-3 gap-2">
        {FACES.map(([vi, icon, en], i) => (
          <Tile key={vi} state={pick === i ? 'picked' : 'idle'} aria-pressed={pick === i} className="min-h-24" onClick={() => setPick(i)}>
            <span aria-hidden="true" className="block text-3xl">{icon}</span><Vi className="font-display text-lg font-bold">{vi}</Vi><span className="block text-sm text-muted">{en}</span>
          </Tile>
        ))}
      </div>
      <Button className="mt-3" disabled={pick === null || round >= 6 || points <= 0} onClick={shake}>Shake the dice</Button>
    </div>
  );
}
