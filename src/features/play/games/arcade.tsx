/** Quick reactions: a shuttlecock, a dragon boat, a penalty spot and falling words. */
import { useEffect, useEffectEvent, useState, useRef } from 'react';
import { answered } from '@/app/progress';
import { useSettings } from '@/app/settings';
import type { Lexeme } from '@/content/deck';
import { Button, Vi } from '@/design/ui';
import { randomInt, shuffle } from '@/engine/practice';
import { say } from '@/services/audio';
import { cue } from '@/services/sfx';
import { deal, levelPool, Tile, type GameProps } from './shared';

const question = (): { item: Lexeme; options: Lexeme[] } => {
  const [item] = deal(1) as [Lexeme];
  const others = deal(2, levelPool().filter((o) => o.id !== item.id && o.en !== item.en));
  return { item, options: shuffle([item, ...others]) };
};

/** Timed games start on a button, so nobody is caught out, and offer a slower pace. */
function Start({ onStart }: { onStart: (slow: boolean) => void }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => onStart(false)}>Start</Button>
      <Button variant="quiet" onClick={() => onStart(true)}>Start, relaxed pace</Button>
    </div>
  );
}

const Options = ({ options, pick, disabled }: { options: Lexeme[]; pick: (l: Lexeme) => void; disabled?: boolean }) => (
  <div className="mt-3 grid grid-cols-3 gap-2">{options.map((o) => <Tile key={o.id} disabled={disabled} onClick={() => pick(o)}>{o.en}</Tile>)}</div>
);

/** Falling games: kick the shuttle back up, or catch the word, before it lands. */
function Faller({ onFinish, kind }: GameProps & { kind: 'shuttle' | 'rain' }) {
  const dialect = useSettings((s) => s.dialect);
  const [pace, setPace] = useState<number | null>(null);
  const [q, setQ] = useState(question);
  const [count, setCount] = useState(0);
  const [lives, setLives] = useState(3);
  const [missed, setMissed] = useState<Lexeme | null>(null);
  const over = lives <= 0 || (kind === 'rain' && count >= 15) || (kind === 'shuttle' && count >= 20);
  const field = useRef<HTMLDivElement>(null);
  // On a short phone screen, bring the whole play area above the bottom bar.
  useEffect(() => {
    if (pace !== null) field.current?.scrollIntoView({ block: 'start' });
  }, [pace]);

  const next = (right: boolean) => {
    cue(right ? 'right' : 'wrong');
    void answered(q.item.id, right);
    const total = count + (right || kind === 'rain' ? 1 : 0);
    const left = right ? lives : lives - 1;
    setCount(total);
    setLives(left);
    // After a miss, the answer stays up long enough to read.
    if (right) setQ(question());
    else setMissed(q.item);
    if (right) void say({ id: q.item.id, text: q.item[dialect], dialect });
    if (left <= 0 || (kind === 'rain' && total >= 15) || (kind === 'shuttle' && total >= 20)) {
      const good = kind === 'rain' ? total - (3 - left) : total;
      onFinish({ score: good / (kind === 'rain' ? 15 : 10), message: kind === 'rain' ? `You caught ${good} words.` : `${total} kicks before the shuttle got away.` });
    }
  };
  const fall = pace === null ? 0 : Math.max(3500, 7000 - count * 250) * pace;
  const miss = useEffectEvent(() => next(false));
  useEffect(() => {
    if (!fall || over || missed) return;
    const timer = setTimeout(miss, fall);
    return () => clearTimeout(timer);
  }, [fall, over, q, missed]);
  useEffect(() => {
    if (!missed) return;
    const timer = setTimeout(() => { setMissed(null); setQ(question()); }, 2200);
    return () => clearTimeout(timer);
  }, [missed]);

  if (pace === null) return <Start onStart={(slow) => setPace(slow ? 2.2 : 1)} />;
  return (
    <div ref={field} className="max-w-md scroll-mt-2 pb-24">
      <p className="font-semibold">{kind === 'shuttle' ? 'Kicks' : 'Words'}: {count} · Lives: {'●'.repeat(Math.max(0, lives))}<span className="sr-only">{lives}</span></p>
      <div className="lacquer-panel relative mt-2 h-64 overflow-hidden [@media(max-height:760px)]:h-40 rounded-2xl">
        <div key={q.item.id + String(count) + String(lives)} style={{ animationDuration: `${fall}ms`, animationPlayState: missed ? 'paused' : 'running' }} className="falling absolute inset-x-0 text-center">
          {kind === 'shuttle' && <span aria-hidden="true" className="block text-4xl">🪶</span>}
          <Vi className="inline-block rounded-full bg-[#faf4e6] px-4 py-1 font-display text-2xl font-bold text-[#7e1620]">{q.item[dialect]}</Vi>
        </div>
      </div>
      <p role="status" className="mt-2 min-h-6 font-semibold">{missed && <><Vi>{missed[dialect]}</Vi> means {missed.en}.</>}</p>
      {!over && <Options options={q.options} disabled={!!missed} pick={(o) => next(o.id === q.item.id)} />}
    </div>
  );
}

export const DaCau = (props: GameProps) => <Faller {...props} kind="shuttle" />;
export const WordRain = (props: GameProps) => <Faller {...props} kind="rain" />;

/** Every right answer is a stroke of the paddle. The other boats keep rowing. */
export function DragonBoat({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const [q, setQ] = useState(question);
  const [boats, setBoats] = useState([0, 0, 0]);
  const [note, setNote] = useState('');
  const over = boats.some((b) => b >= 10);
  const pick = (o: Lexeme) => {
    const right = o.id === q.item.id;
    void answered(q.item.id, right);
    const [me = 0, red = 0, blue = 0] = boats;
    const next = [me + (right ? 1 : 0), red + 0.55 + randomInt(30) / 100, blue + 0.4 + randomInt(40) / 100];
    setBoats(next);
    cue(right ? 'right' : 'wrong');
    setNote(right ? 'Chèo! A strong stroke.' : `Splash. ${q.item[dialect]} means ${q.item.en}.`);
    setQ(question());
    if (next.some((b) => b >= 10)) {
      const place = 1 + next.slice(1).filter((b) => b > (next[0] ?? 0)).length;
      onFinish({ score: place === 1 ? 1 : place === 2 ? 0.6 : 0.3, message: place === 1 ? 'First across the line!' : `You finished ${place === 2 ? 'second' : 'third'}.` });
    }
  };
  return (
    <div className="max-w-md">
      <div role="img" aria-label={`Your boat ${Math.floor(boats[0] ?? 0)} of 10. Rivals ${Math.floor(boats[1] ?? 0)} and ${Math.floor(boats[2] ?? 0)}.`} className="rounded-2xl bg-[#1f6b78] p-3">
        {boats.map((b, i) => (
          <div key={i} className="relative h-11 border-b border-dashed border-white/30">
            <span aria-hidden="true" className="absolute bottom-1 -scale-x-100 text-3xl transition-all duration-500" style={{ left: `${Math.min(1, b / 10) * 85}%` }}>🐉</span>
            {i === 0 && <span className="absolute right-1 top-1 rounded bg-white/90 px-1.5 text-xs font-bold text-[#222]">You’re the top boat</span>}
          </div>
        ))}
      </div>
      <p role="status" className="my-2 min-h-6">{note}</p>
      {!over && (
        <>
          <Vi className="block text-center font-display text-3xl font-bold">{q.item[dialect]}</Vi>
          <Options options={q.options} pick={pick} />
        </>
      )}
    </div>
  );
}

/** Aim at the corner with the right meaning; the keeper guesses. */
export function Penalty({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const [q, setQ] = useState(question);
  const [shots, setShots] = useState<boolean[]>([]);
  const [keeper, setKeeper] = useState(1);
  const [note, setNote] = useState('Pick the corner with the right meaning.');
  const pick = (o: Lexeme) => {
    const right = o.id === q.item.id;
    const aim = q.options.indexOf(o);
    // A right answer beats the keeper more often than not.
    const dive = right && randomInt(10) < 8 ? (aim + 1 + randomInt(2)) % 3 : aim;
    const goal = right && dive !== aim;
    void answered(q.item.id, right);
    const next = [...shots, goal];
    setShots(next);
    setKeeper(dive);
    cue(goal ? 'right' : 'wrong');
    setNote(goal ? 'Vào! Goal!' : right ? 'Saved! Great keeper.' : `Wide. ${q.item[dialect]} means ${q.item.en}.`);
    setQ(question());
    if (next.length === 5) {
      const goals = next.filter(Boolean).length;
      onFinish({ score: goals / 5, message: `${goals} goals from 5.` });
    }
  };
  return (
    <div className="max-w-md">
      <p className="font-semibold">Shots: {shots.map((g) => (g ? '⚽' : '✕')).join(' ')}<span className="sr-only">{shots.filter(Boolean).length} goals</span></p>
      <div aria-hidden="true" className="mt-2 rounded-t-2xl border-x-8 border-t-8 border-[#faf4e6] bg-[#2f7a46] pt-10 text-center">
        <span className="inline-block text-5xl transition-transform duration-500" style={{ transform: `translateX(${(keeper - 1) * 110}px)` }}>🧤</span>
      </div>
      <p role="status" className="my-2 min-h-6">{note}</p>
      {shots.length < 5 && (
        <>
          <Vi className="block text-center font-display text-3xl font-bold">{q.item[dialect]}</Vi>
          <Options options={q.options} pick={pick} />
        </>
      )}
    </div>
  );
}

/** True or false, as many as you can. */
export function TrueFalse({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const make = () => {
    const [a, b] = deal(2) as [Lexeme, Lexeme];
    const truth = randomInt(2) === 0 || a.en === b.en;
    return { item: a, shown: truth ? a.en : b.en, truth };
  };
  const [seconds, setSeconds] = useState<number | null>(null);
  const [q, setQ] = useState(make);
  const [tally, setTally] = useState({ right: 0, wrong: 0 });
  const [note, setNote] = useState('');
  useEffect(() => {
    if (seconds === null || seconds <= 0) return;
    const timer = setTimeout(() => {
      setSeconds(seconds - 1);
      if (seconds === 1) onFinish({ score: (tally.right - tally.wrong) / 15, message: `${tally.right} right and ${tally.wrong} wrong.` });
    }, 1000);
    return () => clearTimeout(timer);
  }, [seconds, tally, onFinish]);
  const pick = (yes: boolean) => {
    const right = yes === q.truth;
    void answered(q.item.id, right);
    setTally({ right: tally.right + Number(right), wrong: tally.wrong + Number(!right) });
    cue(right ? 'right' : 'wrong');
    setNote(right ? 'Đúng.' : `Sai: ${q.item[dialect]} means ${q.item.en}.`);
    setQ(make());
  };
  if (seconds === null) return <Start onStart={(slow) => setSeconds(slow ? 90 : 40)} />;
  return (
    <div className="max-w-md">
      <p className="font-semibold">{seconds} seconds · {tally.right} right</p>
      <div className="lacquer-panel mt-2 rounded-2xl p-6 text-center">
        <Vi className="block font-display text-4xl font-bold">{q.item[dialect]}</Vi>
        <span className="text-xl">means “{q.shown}”?</span>
      </div>
      {seconds > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Tile onClick={() => pick(true)}><Vi className="font-display text-xl font-bold">Đúng</Vi><span className="block text-sm">True</span></Tile>
          <Tile onClick={() => pick(false)}><Vi className="font-display text-xl font-bold">Sai</Vi><span className="block text-sm">False</span></Tile>
        </div>
      )}
      <p role="status" className="mt-3 min-h-6">{note}</p>
    </div>
  );
}
