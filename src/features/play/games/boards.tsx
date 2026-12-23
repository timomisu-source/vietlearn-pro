/** Pairing, building, sorting and remembering. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { answered } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { sentenceText, STORIES, VOCAB } from '@/content/library';
import { LanternShape } from '@/design/Lantern';
import { Button, Vi } from '@/design/ui';
import { randomInt, shuffle } from '@/engine/practice';
import { numberToVietnamese } from '@/engine/numbers';
import { stripTone } from '@/engine/vietnamese';
import { Typed } from '@/features/practice/Typed';
import { say } from '@/services/audio';
import { cue } from '@/services/sfx';
import { unmarked } from '@/engine/vietnamese';
import { deal, Tile, type GameProps, sentencePool, Hear } from './shared';
import type { Lexeme } from '@/content/deck';

/** Face-down cards: find each Vietnamese word and its meaning. */
export function Memory({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const cards = useMemo(() => shuffle(deal(6).flatMap((l) => [{ key: `${l.id}-vi`, id: l.id, text: l[dialect], vi: true }, { key: `${l.id}-en`, id: l.id, text: l.en, vi: false }])), [dialect]);
  const [open, setOpen] = useState<string[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [turns, setTurns] = useState(0);
  const flip = (key: string) => {
    if (open.includes(key)) return;
    const next = open.length === 2 ? [key] : [...open, key];
    setOpen(next);
    if (next.length < 2) return;
    const [a, b] = next.map((k) => cards.find((c) => c.key === k));
    setTurns(turns + 1);
    if (a && b && a.id === b.id) {
      const all = [...found, a.id];
      setFound(all);
      setOpen([]);
      void say({ id: a.id, text: (a.vi ? a : b).text, dialect });
      if (all.length === 6) onFinish({ score: Math.min(1, 9 / (turns + 1)), message: `All six pairs in ${turns + 1} turns.` });
    }
  };
  return (
    <div className="grid max-w-xl grid-cols-3 gap-2 sm:grid-cols-4">
      {cards.map((c, i) => {
        const up = open.includes(c.key) || found.includes(c.id);
        return (
          <Tile key={c.key} state={found.includes(c.id) ? 'right' : 'idle'} className={`min-h-24 ${up ? 'flip-in' : 'lacquer-panel'}`} aria-label={up ? c.text : `Card ${i + 1}, face down`} onClick={() => !found.includes(c.id) && flip(c.key)}>
            {up ? <span lang={c.vi ? 'vi' : 'en'} className={c.vi ? 'font-display text-lg font-bold' : ''}>{c.text}</span> : <span aria-hidden="true" className="font-display text-2xl text-[#e3b65a]">✿</span>}
          </Tile>
        );
      })}
    </div>
  );
}

/** Two columns. Tap a word, then its meaning. */
export function MatchLines({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const words = useMemo(() => deal(6), []);
  const meanings = useMemo(() => shuffle(words), [words]);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);
  const match = (id: string) => {
    if (!picked) return;
    if (id !== picked) {
      setWrong(id);
      setSlips(slips + 1);
      void answered(picked, false);
      return;
    }
    const all = [...done, id];
    setDone(all);
    setPicked(null);
    setWrong(null);
    void answered(id, true);
    if (all.length === words.length) onFinish({ score: words.length / (words.length + slips), message: slips ? `Matched, with ${slips} slips.` : 'Six for six!' });
  };
  return (
    <div className="grid max-w-xl grid-cols-2 gap-3">
      <div className="grid gap-2">
        {words.map((l) => <Tile key={l.id} state={done.includes(l.id) ? 'right' : picked === l.id ? 'picked' : 'idle'} aria-pressed={picked === l.id} disabled={done.includes(l.id)} onClick={() => { setPicked(l.id); setWrong(null); void say({ id: l.id, text: l[dialect], dialect }); }}><Vi className="font-display text-lg font-bold">{l[dialect]}</Vi></Tile>)}
      </div>
      <div className="grid gap-2">
        {meanings.map((l) => <Tile key={l.id} state={done.includes(l.id) ? 'right' : wrong === l.id ? 'wrong' : 'idle'} disabled={done.includes(l.id)} onClick={() => match(l.id)}>{l.en}</Tile>)}
      </div>
    </div>
  );
}

/** Put the chunks in order. */
export function Builder({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const list = useMemo(() => shuffle(sentencePool()).slice(0, 5), []);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [state, setState] = useState<'building' | 'right' | 'wrong'>('building');
  const sentence = list[index];
  const tiles = useMemo(() => shuffle((sentence?.parts ?? []).map((p, i) => ({ ...p, i }))), [sentence]);
  if (!sentence) return null;
  const check = () => {
    const made = chosen.map((i) => sentence.parts[i]?.vi).join(' ');
    const right = [sentenceText(sentence.parts), ...(sentence.also ?? [])].some((ok) => ok.toLocaleLowerCase('vi') === made?.toLocaleLowerCase('vi'));
    cue(right ? 'right' : 'wrong');
    setState(right ? 'right' : 'wrong');
    if (right) { setScore(score + 1); void say({ id: sentence.id, text: made, dialect }); }
  };
  const next = () => {
    if (index + 1 === list.length) return onFinish({ score: score / list.length, message: `${score} of ${list.length} sentences built.` });
    setIndex(index + 1); setChosen([]); setState('building');
  };
  return (
    <div className="max-w-xl">
      <p className="text-sm font-semibold text-muted">{index + 1} of {list.length}</p>
      <p className="mt-1 text-lg font-semibold">{sentence.en}</p>
      <div aria-live="polite" className="mt-3 flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-control p-3">
        {chosen.map((i) => <Tile key={i} disabled={state !== 'building'} onClick={() => setChosen(chosen.filter((x) => x !== i))}><Vi className="font-display text-lg font-bold">{unmarked(sentence.parts[i]?.vi ?? '')}</Vi></Tile>)}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {tiles.filter((t) => !chosen.includes(t.i)).map((t) => <Tile key={t.i} disabled={state !== 'building'} onClick={() => setChosen([...chosen, t.i])}><Vi className="font-display text-lg font-bold">{unmarked(t.vi)}</Vi></Tile>)}
      </div>
      {state !== 'building' && (
        <div role="status" className={`settle mt-4 rounded-xl border-l-4 bg-card p-4 ${state === 'right' ? 'border-jade' : 'border-lacquer'}`}>
          <p className="font-semibold">{state === 'right' ? 'That’s the order.' : 'The usual order is:'}</p>
          <Vi className="font-display text-xl font-bold">{sentenceText(sentence.parts)}</Vi>
          <p className="text-sm text-muted">{sentence.parts.filter((p) => p.en).map((p) => `${p.vi} (${p.en})`).join(' · ')}</p>
        </div>
      )}
      {state === 'building'
        ? <Button className="mt-4" disabled={chosen.length !== tiles.length} onClick={check}>Check</Button>
        : <Button className="mt-4 scroll-mb-28" onClick={next}>{index + 1 === list.length ? 'Finish' : 'Next'}</Button>}
    </div>
  );
}

export function Dictation({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const items = useMemo(() => deal(6), []);
  return <Typed items={items} dialect={dialect} heard onFinish={(correct) => onFinish({ score: correct / items.length, message: `${correct} of ${items.length} spelled perfectly.` })} after={null} />;
}

/** The letters of a word, jumbled. */
export function Scramble({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const items = useMemo(() => deal(6, undefined).map((l) => ({ ...l, letters: shuffle([...l[dialect].normalize('NFC')].filter((c) => c !== ' ').map((c, i) => ({ c, i }))) })), [dialect]);
  const [index, setIndex] = useState(0);
  const [built, setBuilt] = useState<number[]>([]);
  const [peeks, setPeeks] = useState(0);
  const item = items[index];
  if (!item) return null;
  const target = item[dialect].normalize('NFC').replaceAll(' ', '');
  const text = built.map((i) => item.letters.find((l) => l.i === i)?.c).join('');
  const full = built.length === item.letters.length;
  const right = text === target;
  const next = () => {
    if (index + 1 === items.length) return onFinish({ score: (items.length - peeks) / items.length, message: `All words unscrambled${peeks ? `, with ${peeks} skipped` : ''}.` });
    setIndex(index + 1); setBuilt([]);
  };
  return (
    <div className="max-w-xl">
      <p className="text-sm font-semibold text-muted">{index + 1} of {items.length}</p>
      <p className="text-lg font-semibold">{item.en}</p>
      <p aria-live="polite" className="my-3 min-h-14 rounded-2xl border-2 border-dashed border-control p-3 font-display text-2xl font-bold" lang="vi">{text}</p>
      <div className="flex flex-wrap gap-2">
        {item.letters.map((l) => <Tile key={l.i} className="min-w-12 font-display text-xl" disabled={built.includes(l.i)} onClick={() => setBuilt([...built, l.i])}>{built.includes(l.i) ? '·' : l.c}</Tile>)}
      </div>
      <p role="status" className="mt-3 font-semibold">{full && (right ? `Yes: ${item[dialect]}` : 'Not quite. Undo and try again.')}</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <Button variant="quiet" disabled={!built.length} onClick={() => setBuilt(built.slice(0, -1))}>Undo</Button>
        {full && right
          ? <Button onClick={() => { void answered(item.id, true); next(); }}>Next</Button>
          : <Button variant="quiet" onClick={() => { setPeeks(peeks + 1); void answered(item.id, false); next(); }}>Skip</Button>}
      </div>
    </div>
  );
}

/** Which half of the country says it that way? */
export function NorthSouth({ onFinish }: GameProps) {
  const items = useMemo(() => shuffle(VOCAB.filter((w) => w.south).flatMap((w) => [{ id: w.id, text: w.text, region: 'north' as const, other: w.south ?? '', en: w.en }, { id: w.id, text: w.south ?? '', region: 'south' as const, other: w.text, en: w.en }])).slice(0, 10), []);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState('');
  const [heard, setHeard] = useState<{ id: string; text: string; region: 'north' | 'south' }>();
  const item = items[index];
  const pick = (region: string) => {
    if (!item) return;
    const right = item.region === region;
    setHeard(item);
    cue(right ? 'right' : 'wrong');
    setLast(`${right ? 'Yes.' : 'No.'} “${item.text}” (${item.en}) is ${item.region}ern; the other side says “${item.other}”.`);
    setScore(score + Number(right));
    setIndex(index + 1);
    if (index + 1 === items.length) onFinish({ score: (score + Number(right)) / items.length, message: `${score + Number(right)} of ${items.length} sorted.` });
  };
  return (
    <div className="max-w-xl">
      {item && (
        <>
          <p className="text-sm font-semibold text-muted">{index + 1} of {items.length}</p>
          <div key={index} className="settle lacquer-panel mt-2 grid min-h-32 place-items-center rounded-2xl p-6 text-center">
            <span><Vi className="block font-display text-4xl font-bold">{item.text}</Vi>{item.en}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Tile onClick={() => pick('north')}><span className="block font-semibold">North</span><span className="text-sm text-muted">Hà Nội</span></Tile>
            <Tile onClick={() => pick('south')}><span className="block font-semibold">South</span><span className="text-sm text-muted">Sài Gòn</span></Tile>
          </div>
        </>
      )}
      {heard && <Button variant="quiet" aria-label={`Hear ${heard.text}`} onClick={() => void say({ id: heard.id, text: heard.text, dialect: heard.region })}>🔊 {heard.text}</Button>}
      <p role="status" className="mt-4">{last}</p>
    </div>
  );
}

/** Hear a price, key it in. */
export function MarketPrice({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const prices = useMemo(() => Array.from({ length: 6 }, () => (1 + randomInt(40)) * 5 + (randomInt(10) < 3 ? 100 : 0)), []);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [score, setScore] = useState(0);
  const [last, setLast] = useState('');
  const price = prices[index];
  const words = price === undefined ? '' : `${numberToVietnamese(price, dialect)} ${dialect === 'north' ? 'nghìn' : 'ngàn'}`;
  const pay = () => {
    if (price === undefined || !typed) return;
    const right = Number(typed) === price;
    cue(right ? 'right' : 'wrong');
    setLast(`${right ? 'Correct.' : 'Not quite.'} ${words} = ${price},000 dong.`);
    setScore(score + Number(right));
    setTyped('');
    setIndex(index + 1);
    if (index + 1 === prices.length) onFinish({ score: (score + Number(right)) / prices.length, message: `${score + Number(right)} of ${prices.length} prices right.` });
  };
  return (
    <div className="max-w-sm">
      {price !== undefined && (
        <>
          <p className="text-sm font-semibold text-muted">{index + 1} of {prices.length}</p>
          <div className="lacquer-panel mt-2 rounded-2xl p-5 text-center"><span className="text-sm">The seller says</span><Vi className="block font-display text-2xl font-bold">“{words}”</Vi><Hear id={`price-${price}`} text={words} label="the price" /></div>
          <p aria-live="polite" className="my-3 text-center font-display text-4xl font-bold">{typed || '0'},000 ₫</p>
          <div className="grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => <Tile key={d} onClick={() => setTyped((typed + d).slice(0, 3))}>{d}</Tile>)}
            <Tile aria-label="Delete" onClick={() => setTyped(typed.slice(0, -1))}>⌫</Tile>
            <Tile onClick={() => setTyped((typed + '0').slice(0, 3))}>0</Tile>
            <Button onClick={pay} disabled={!typed}>Pay</Button>
          </div>
        </>
      )}
      <p role="status" className="mt-4">{last}</p>
    </div>
  );
}

const DISHES = [['phở bò', 'beef phở'], ['phở gà', 'chicken phở'], ['bún chả', 'grilled pork with noodles'], ['bánh mì', 'filled baguette']] as const;
const EXTRAS = [['hành', 'spring onion'], ['ớt', 'chilli'], ['rau thơm', 'herbs'], ['trứng', 'egg'], ['chanh', 'lime']] as const;

const CHEF: readonly string[] = [...DISHES, ...EXTRAS].map(([vi]) => vi);

/** Read the order, make the dish. */
export function PhoChef({ onFinish }: GameProps) {
  const orders = useMemo(() => Array.from({ length: 4 }, () => {
    const [dish] = shuffle(DISHES);
    const [yes, no] = shuffle(EXTRAS);
    return { dish: dish ?? DISHES[0], yes: yes ?? EXTRAS[0], no: no ?? EXTRAS[1] };
  }), []);
  const [index, setIndex] = useState(0);
  const [dish, setDish] = useState('');
  const [extras, setExtras] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState('');
  const order = orders[index];
  const serve = () => {
    if (!order) return;
    const right = dish === order.dish[0] && extras.length === 1 && extras[0] === order.yes[0];
    cue(right ? 'right' : 'wrong');
    setLast(right ? 'Ngon quá! The customer is delighted.' : `Not what they asked: ${order.dish[1]}, with ${order.yes[1]}, no ${order.no[1]}.`);
    setScore(score + Number(right)); setDish(''); setExtras([]); setIndex(index + 1);
    if (index + 1 === orders.length) onFinish({ score: (score + Number(right)) / orders.length, message: `${score + Number(right)} of ${orders.length} happy customers.` });
  };
  return (
    <div className="max-w-xl">
      {order && (
        <>
          <div className="lacquer-panel rounded-2xl p-5">
            <p className="text-sm">Customer {index + 1} of {orders.length}</p>
            <Vi className="block font-display text-xl font-bold">“Cho tôi {order.dish[0]}, thêm {order.yes[0]}, không {order.no[0]} nhé.”</Vi>
            <span className="flex flex-wrap gap-2">{[order.dish[0], order.yes[0], order.no[0]].map((t) => <Hear key={t} id={`chef-${CHEF.indexOf(t)}`} text={t} />)}</span>
          </div>
          <p className="mt-4 font-semibold">Dish</p>
          <div className="mt-2 grid grid-cols-2 gap-2">{DISHES.map(([vi]) => <Tile key={vi} state={dish === vi ? 'picked' : 'idle'} aria-pressed={dish === vi} onClick={() => setDish(vi)}><Vi>{vi}</Vi></Tile>)}</div>
          <p className="mt-4 font-semibold">Extras</p>
          <div className="mt-2 flex flex-wrap gap-2">{EXTRAS.map(([vi]) => <Tile key={vi} state={extras.includes(vi) ? 'picked' : 'idle'} aria-pressed={extras.includes(vi)} onClick={() => setExtras(extras.includes(vi) ? extras.filter((e) => e !== vi) : [...extras, vi])}><Vi>{vi}</Vi></Tile>)}</div>
          <Button className="mt-4" disabled={!dish} onClick={serve}>Serve it</Button>
        </>
      )}
      <p role="status" className="mt-4 font-semibold">{last}</p>
    </div>
  );
}

/** Guess the word letter by letter before the lanterns go out. */
export function LanternGuess({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const [item] = useState(() => deal(1)[0] as Lexeme);
  const [tried, setTried] = useState<string[]>([]);
  const word = item[dialect].normalize('NFC');
  const bare = (c: string) => stripTone(c);
  const lives = 6 - tried.filter((t) => ![...word].some((c) => bare(c) === t)).length;
  const solved = [...word].every((c) => c === ' ' || tried.includes(bare(c)));
  const over = solved || lives <= 0;
  const guess = (letter: string) => {
    if (over || tried.includes(letter)) return;
    const next = [...tried, letter];
    setTried(next);
    const misses = next.filter((t) => ![...word].some((c) => bare(c) === t)).length;
    if ([...word].every((c) => c === ' ' || next.includes(bare(c)))) { void answered(item.id, true); onFinish({ score: (6 - misses) / 6, message: `${word}: ${item.en}.` }); }
    else if (misses >= 6) { void answered(item.id, false); onFinish({ score: 0, message: `The word was ${word}: ${item.en}.` }); }
  };
  return (
    <div className="max-w-xl">
      <div aria-label={`${lives} lanterns still lit`} role="img" className="flex gap-2">
        {[0, 1, 2, 3, 4, 5].map((i) => <LanternShape key={i} color={i % 2 ? 'gold' : 'red'} shape={i % 3} className={`w-10 transition-opacity duration-700 ${i < lives ? '' : 'opacity-15 grayscale'}`} />)}
      </div>
      <p className="mt-4 text-lg">Clue: {item.en}</p>
      <p aria-live="polite" lang="vi" className="my-3 font-display text-4xl font-bold tracking-widest">{[...word].map((c) => (c === ' ' ? ' \u00a0 ' : tried.includes(bare(c)) || over ? c : '_')).join(' ')}</p>
      <div className="flex flex-wrap gap-1.5">
        {[...'aăâbcdđeêghiklmnoôơpqrstuưvxy'].map((l) => <Tile key={l} className="min-h-11 min-w-11 !px-0 font-display text-lg" disabled={over || tried.includes(l)} state={tried.includes(l) ? ([...word].some((c) => bare(c) === l) ? 'right' : 'wrong') : 'idle'} onClick={() => guess(l)}>{l}</Tile>)}
      </div>
    </div>
  );
}

/** A growing sequence of Vietnamese numbers to remember. */
export function DrumEcho({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const [sequence, setSequence] = useState<number[]>(() => [1 + randomInt(6)]);
  const [step, setStep] = useState(0);
  const [lit, setLit] = useState<number | null>(null);
  const [showing, setShowing] = useState(true);
  const [over, setOver] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => {
    timers.current = sequence.flatMap((n, i) => [
      window.setTimeout(() => { setLit(n); void say({ id: `number-${n}`, text: numberToVietnamese(n, dialect), dialect }); }, 500 + i * 1100),
      window.setTimeout(() => { setLit(null); if (i === sequence.length - 1) setShowing(false); }, 1300 + i * 1100),
    ]);
    return () => timers.current.forEach(clearTimeout);
  }, [sequence, dialect]);
  const hit = (n: number) => {
    if (showing || over) return;
    if (sequence[step] !== n) { setOver(true); onFinish({ score: (sequence.length - 1) / 7, message: `You echoed ${sequence.length - 1} numbers.` }); return; }
    if (step + 1 < sequence.length) return setStep(step + 1);
    setStep(0);
    if (sequence.length === 8) { setOver(true); onFinish({ score: 1, message: 'Eight in a row. What a memory!' }); return; }
    setShowing(true);
    setSequence([...sequence, 1 + randomInt(6)]);
  };
  return (
    <div className="max-w-sm">
      <p role="status" className="mb-3 font-semibold">{over ? 'Done' : showing ? 'Watch and listen…' : `Your turn: ${step + 1} of ${sequence.length}`}</p>
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3, 4, 5, 6].map((n) => <Tile key={n} state={lit === n ? 'picked' : 'idle'} className={`aspect-square ${lit === n ? 'lacquer-panel' : ''}`} onClick={() => hit(n)}><Vi className="font-display text-2xl font-bold">{numberToVietnamese(n, dialect)}</Vi></Tile>)}
      </div>
    </div>
  );
}

/** A four-by-four sudoku written in Vietnamese numbers. */
export function NumberSudoku({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const puzzle = useMemo(() => {
    const map = shuffle([1, 2, 3, 4]);
    const digit = (v: number) => map[v] ?? 1;
    const flip = randomInt(2) === 0;
    const solved = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]].flatMap((row) => row.map(digit));
    const cells = flip ? solved.map((_, i) => solved[(i % 4) * 4 + Math.floor(i / 4)] ?? 1) : solved;
    const hidden = new Set(shuffle(cells.map((_, i) => i)).slice(0, 8));
    return { cells, hidden };
  }, []);
  const [values, setValues] = useState<number[]>(() => puzzle.cells.map((v, i) => (puzzle.hidden.has(i) ? 0 : v)));
  const groups = [0, 1, 2, 3].flatMap((i) => [[0, 1, 2, 3].map((j) => i * 4 + j), [0, 1, 2, 3].map((j) => j * 4 + i), [0, 1, 4, 5].map((j) => j + (i % 2) * 2 + Math.floor(i / 2) * 8)]);
  const done = values.every(Boolean) && groups.every((g) => new Set(g.map((i) => values[i])).size === 4);
  const cycle = (i: number) => {
    if (done || !puzzle.hidden.has(i)) return;
    const next = values.slice();
    next[i] = ((next[i] ?? 0) + 1) % 5;
    setValues(next);
    if (next.every(Boolean) && groups.every((g) => new Set(g.map((k) => next[k])).size === 4)) onFinish({ score: 1, message: 'Solved. Every row, column and box.' });
  };
  return (
    <div className="grid max-w-xs grid-cols-4 gap-1">
      {values.map((v, i) => (
        <button key={i} type="button" onClick={() => cycle(i)} aria-label={`Row ${Math.floor(i / 4) + 1}, column ${(i % 4) + 1}: ${v ? numberToVietnamese(v, dialect) : 'empty'}${puzzle.hidden.has(i) ? '' : ', fixed'}`}
          className={`aspect-square rounded-lg border font-display text-xl font-bold ${puzzle.hidden.has(i) ? 'border-control bg-card text-lacquer' : 'border-line bg-line'} ${i % 4 === 1 ? 'mr-1' : ''} ${Math.floor(i / 4) === 1 ? 'mb-1' : ''}`}>
          <Vi>{v ? numberToVietnamese(v, dialect) : ''}</Vi>
        </button>
      ))}
    </div>
  );
}

/** Put moments from history in order. */
export function Timeline({ onFinish }: GameProps) {
  const pool = useMemo(() => shuffle(STORIES.filter((s) => s.year !== undefined && !s.solemn)).slice(0, 5), []);
  const [order, setOrder] = useState<string[]>([]);
  const sorted = [...pool].sort((a, b) => (a.year ?? 0) - (b.year ?? 0));
  const pick = (id: string) => {
    const next = [...order, id];
    setOrder(next);
    if (next.length === pool.length) {
      const right = next.filter((x, i) => sorted[i]?.id === x).length;
      onFinish({ score: right / pool.length, message: `${right} of ${pool.length} in the right place.` });
    }
  };
  return (
    <div className="max-w-xl">
      <p className="mb-3 font-semibold">Tap from the oldest to the newest.</p>
      <div className="grid gap-2">
        {pool.map((s) => {
          const n = order.indexOf(s.id);
          return <Tile key={s.id} state={n >= 0 ? 'picked' : 'idle'} disabled={n >= 0} className="text-left" onClick={() => pick(s.id)}>{n >= 0 && <strong className="mr-2">{n + 1}.</strong>}{s.title}</Tile>;
        })}
      </div>
      {order.length === pool.length && <ol className="mt-4 list-decimal pl-6">{sorted.map(({ id, title, year = 0 }) => <li key={id}>{year < 0 ? `c. ${-year} BCE` : year}: {title}</li>)}</ol>}
    </div>
  );
}
