import { unmarked } from '@/engine/vietnamese';
/** Games that are a short run of choices, each asking for a different skill. */
import { useMemo } from 'react';
import { Link } from 'react-router';
import { useSettings } from '@/app/settings';
import { sentenceText, STORIES, WORDS } from '@/content/library';
import { DECK_TOPICS } from '@/content/deck';
import { TONE_INFO } from '@/content/tones';
import { Vi } from '@/design/ui';
import { randomInt, shuffle } from '@/engine/practice';
import { numberToVietnamese, timeToVietnamese } from '@/engine/numbers';
import { stripTone, toneOf } from '@/engine/vietnamese';
import { Quiz, type Round } from '@/features/practice/Quiz';
import { Panel, toRound } from '@/features/practice/rounds';
import { say } from '@/services/audio';
import { COMMON, deal, levelPool, type GameProps, sentencePool, Hear } from './shared';

function Rounds({ rounds, onFinish, question = 'Choose one' }: { rounds: Round[]; onFinish: GameProps['onFinish']; question?: string }) {
  return (
    <Quiz
      rounds={rounds}
      question={question}
      ending="Round over"
      onFinish={(correct) => onFinish({ score: correct / rounds.length, message: `${correct} out of ${rounds.length}.` })}
      after={() => null}
    />
  );
}

const big = (text: string) => <Vi className="font-display text-3xl font-bold">{text}</Vi>;
const choices = (right: string, wrong: readonly string[]) => shuffle([right, ...wrong]).map((t) => ({ id: t, label: t }));

export function FillGap({ onFinish }: GameProps) {
  const rounds = useMemo(() => deal2(sentencePool(), 8).map((s): Round => {
    const gap = randomInt(s.parts.length);
    const right = unmarked(s.parts[gap]?.vi ?? '');
    const others = shuffle([...new Set(sentencePool().flatMap((x) => x.parts.map((p) => unmarked(p.vi))))].filter((v) => v !== right && !s.parts.some((p) => unmarked(p.vi) === v))).slice(0, 3);
    return {
      prompt: <Panel><div>{big(s.parts.map((p, i) => (i === gap ? '_____' : p.vi)).join(' '))}<span className="mt-2 block">{s.en}</span></div></Panel>,
      options: choices(right, others),
      answer: right,
      explain: () => <><p><Vi className="font-semibold">{sentenceText(s.parts)}</Vi><span className="block text-muted">{s.parts[gap]?.en}</span></p><Hear id={s.id} text={sentenceText(s.parts)} label="the sentence" /></>,
    };
  }), []);
  return <Rounds rounds={rounds} onFinish={onFinish} question="Which word fills the gap?" />;
}

const deal2 = <T,>(pool: readonly T[], n: number) => shuffle(pool).slice(0, n);

export function TonePainter({ onFinish }: GameProps) {
  const rounds = useMemo(() => {
    const marks = ['', '\u0300', '\u0301', '\u0309', '\u0303', '\u0323'];
    return deal2(WORDS.filter((w) => !w.text.includes(' ')), 8).map((w): Round => {
      const bare = stripTone(w.text);
      const at = w.text.normalize('NFD').replace(/[\u0300\u0301\u0309\u0303\u0323]/g, '').length;
      const position = [...bare].findIndex((_, i) => [...w.text][i] !== [...bare][i]);
      const vowel = position >= 0 ? position : [...bare].findIndex((c) => 'aăâeêioôơuưy'.includes(c.normalize('NFC')));
      const variants = marks.map((m) => [...bare].map((c, i) => (i === Math.min(vowel, at) ? (c + m).normalize('NFC') : c)).join(''));
      const wrong = shuffle(variants.filter((v) => toneOf(v) !== toneOf(w.text))).slice(0, 3);
      return {
        itemId: w.id,
        prompt: <Panel><div>{big(bare)}<span className="mt-1 block text-lg">should mean “{w.en}”</span></div></Panel>,
        options: shuffle([w.text, ...wrong]).map((t) => ({ id: t === w.text ? w.id : t, label: <Vi className="font-display text-xl font-bold">{t}</Vi> })),
        answer: w.id,
        explain: () => <p><Vi className="font-display text-xl font-bold">{w.text}</Vi> takes <Vi>{TONE_INFO.find((t) => t.id === toneOf(w.text))?.name}</Vi>.</p>,
      };
    });
  }, []);
  return <Rounds rounds={rounds} onFinish={onFinish} question="Paint on the right tone" />;
}

export function EarPick({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const rounds = useMemo(() => deal(8).map((item) => toRound({ item, mode: 'listening', options: shuffle([item, ...deal(3, levelPool().filter((o) => o.id !== item.id && o.en !== item.en))]) }, dialect)), [dialect]);
  return <Rounds rounds={rounds} onFinish={onFinish} />;
}

export function OddOneOut({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const rounds = useMemo(() => {
    const topics = DECK_TOPICS.filter((t) => ['people', 'food', 'numbers', 'places', 'travel', 'nature', 'verbs'].includes(t.id));
    return deal2(topics, 6).map((topic): Round => {
      const same = deal(3, COMMON.filter((l) => l.topic === topic.id));
      const [odd] = deal(1, COMMON.filter((l) => !['people', 'nature', topic.id].includes(l.topic)));
      const all = shuffle([...same, ...(odd ? [odd] : [])]);
      return {
        prompt: <Panel><span className="font-display text-2xl font-bold">Three belong together. Which doesn’t?</span></Panel>,
        options: all.map((l) => ({ id: l.id, label: <Vi className="font-display text-xl font-bold">{l[dialect]}</Vi> })),
        answer: odd?.id ?? '',
        explain: () => <p>The group is “{topic.title.toLowerCase()}”. {all.map((l) => `${l[dialect]} = ${l.en}`).join(' · ')}</p>,
      };
    });
  }, [dialect]);
  return <Rounds rounds={rounds} onFinish={onFinish} />;
}

const PEOPLE = [
  ['A man a few years older than you', 'anh'], ['A woman a few years older than you', 'chị'], ['A student younger than you', 'em'],
  ['A woman your grandmother’s age', 'bà'], ['A man your grandfather’s age', 'ông'], ['A friend your own age', 'bạn'],
  ['A man a bit older than your father', 'bác'], ['A woman a bit younger than your mother', 'cô'], ['A small child', 'cháu'], ['Your male teacher', 'thầy'],
] as const;

export function Pronouns({ onFinish }: GameProps) {
  const rounds = useMemo(() => deal2(PEOPLE, 8).map(([who, word]): Round => ({
    prompt: <Panel><span className="font-display text-2xl font-bold">{who}</span></Panel>,
    options: choices(word, shuffle(PEOPLE.map((p) => p[1]).filter((w) => w !== word)).slice(0, 3)),
    answer: word,
    explain: () => <><p>Call them <Vi className="font-semibold">{word}</Vi>.</p><Hear id={`v-${stripTone(word)}`} text={word} /></>,
  })), []);
  return <Rounds rounds={rounds} onFinish={onFinish} question="What do you call them?" />;
}

export function Clock({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const rounds = useMemo(() => {
    const show = (h: number, m: number) => `${h}:${String(m).padStart(2, '0')}`;
    const random = () => [1 + randomInt(12), [0, 15, 30, 45, 5, 20][randomInt(6)] ?? 0] as const;
    return Array.from({ length: 8 }, (): Round => {
      const [h, m] = random();
      const right = show(h, m);
      const wrong = new Set<string>();
      while (wrong.size < 3) {
        const other = show(...random());
        if (other !== right) wrong.add(other);
      }
      const text = timeToVietnamese(h, m);
      return {
        play: () => void say({ id: `clock-${h}-${m}`, text, dialect }),
        prompt: <Panel>{big(text)}</Panel>,
        options: choices(right, [...wrong]),
        answer: right,
        explain: () => <p><Vi>{text}</Vi> is {right}. {m === 30 && <><Vi>Rưỡi</Vi> means half past.</>}</p>,
      };
    });
  }, [dialect]);
  return <Rounds rounds={rounds} onFinish={onFinish} question="What time is it?" />;
}

export function NumberEar({ onFinish }: GameProps) {
  const dialect = useSettings((s) => s.dialect);
  const rounds = useMemo(() => Array.from({ length: 8 }, (): Round => {
    const n = 41 + randomInt(60) * 16; // every one of these has a recorded clip
    const near = [n + 10, n - 10 > 0 ? n - 10 : n + 20, n + 100, Math.abs(n - 100) || n + 1, n + 1].filter((x) => x !== n);
    const text = numberToVietnamese(n, dialect);
    const wrong = shuffle([...new Set(near)]).slice(0, 3).map(String);
    return {
      play: () => void say({ id: `number-${n}`, text, dialect }),
      prompt: <Panel>{big(text)}</Panel>,
      options: choices(String(n), wrong),
      answer: String(n),
      explain: () => <p><Vi>{text}</Vi> = {n}</p>,
    };
  }), [dialect]);
  return <Rounds rounds={rounds} onFinish={onFinish} question="Which number is it?" />;
}

export function Trivia({ onFinish }: GameProps) {
  // War and hardship stories are left out: they aren't quiz-show material.
  const rounds = useMemo(() => deal2(STORIES.filter((s) => !s.solemn), 8).map((s): Round => ({
    prompt: <Panel><span><span className="block text-sm">From the story “{s.title}”</span><span className="font-display text-xl font-bold">{s.check.question}</span></span></Panel>,
    options: shuffle(s.check.options).map((t) => ({ id: t, label: t })),
    answer: s.check.options[0] ?? '',
    explain: () => <><p>{s.check.why}</p><Link to={`/explore/${s.id}`} className="inline-block py-2 text-jade underline">Read the story</Link></>,
  })), []);
  return <Rounds rounds={rounds} onFinish={onFinish} />;
}
