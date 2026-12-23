import { AudioLines } from 'lucide-react';
import { useMemo, useState } from 'react';
import { award, useProgress } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { WORDS } from '@/content/library';
import { TONE_INFO, type ToneInfo } from '@/content/tones';
import type { Dialect, Tone } from '@/content/types';
import { Speak } from '@/design/Speak';
import { ToneContour } from '@/design/ToneContour';
import { Button, ButtonLink, Choices, PageHeader, Vi } from '@/design/ui';
import { Quiz, type Miss, type Round } from '@/features/practice/Quiz';
import { SNIPER_ROUNDS, SNIPER_STAGES, SNIPER_XP, sniperWords, soundOf, stageTones, suggestedStage } from '@/engine/practice';
import { toneOf } from '@/engine/vietnamese';
import { hasClip, hum, preload, say, type Speaker } from '@/services/audio';

const info = (id: string): ToneInfo => TONE_INFO.find((t) => t.id === id) ?? (TONE_INFO[0] as ToneInfo);
const nameOf = (tone: Tone, dialect: Dialect) => (dialect === 'south' && tone === 'hoi' ? 'Hỏi / Ngã' : info(tone).name);

function makeRounds(stage: number, dialect: Dialect): Round[] {
  const tones = stageTones(stage, dialect);
  const recorded = WORDS.filter((word) => hasClip({ id: word.id, dialect }));
  const words = sniperWords(recorded.length > 0 ? recorded : WORDS, tones, dialect);
  return words.map((word) => {
    // Hearing several people say a tone trains the ear better than hearing one.
    const speaker: Speaker = Math.random() < 0.5 ? 'f' : 'm';
    const line = { id: word.id, text: word.text, dialect, speaker };
    const answer = soundOf(toneOf(word.text), dialect);
    preload([line]);
    const listen = () => {
      void say(line).then((heard) => {
        if (heard === 'none') void hum(info(answer).contour[dialect]);
      });
    };
    return {
      itemId: word.id,
      play: listen,
      prompt: (
        <button type="button" onClick={listen} className="lacquer-panel grid w-full place-items-center gap-2 rounded-2xl py-9 transition active:scale-[0.98]">
          <AudioLines aria-hidden="true" size={44} className="text-[#e3b65a]" />
          <span className="font-semibold">Hear it again</span>
        </button>
      ),
      options: tones.map((tone) => ({
        id: tone,
        label: (
          <>
            <ToneContour contour={info(tone).contour[dialect]} className="w-16 shrink-0 text-lacquer" />
            <span><Vi className="font-semibold">{nameOf(tone, dialect)}</Vi> <span className="text-muted">{info(tone).feel.toLowerCase()}</span></span>
          </>
        ),
      })),
      answer,
      explain: (chosen) => (
        <div className="flex items-center justify-between gap-3">
          <p>
            <Vi className="font-display text-2xl font-bold">{word.text}</Vi> means “{word.en}”. {info(answer).contour[dialect].how}
            {chosen !== answer && <> <Vi>{nameOf(chosen as Tone, dialect)}</Vi> sounds different: {info(chosen).mnemonic.toLowerCase()}</>}
          </p>
          <Speak line={line} />
        </div>
      ),
    };
  });
}

function mixUps(misses: readonly Miss[], dialect: Dialect): string | null {
  const counts = new Map<string, number>();
  for (const { answer, chosen } of misses) {
    const pair = [answer, chosen].sort().map((id) => nameOf(id as Tone, dialect)).join(' and ');
    counts.set(pair, (counts.get(pair) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}

export function ToneSniper() {
  const dialect = useSettings((s) => s.dialect);
  const activities = useProgress((s) => s.activities);
  const suggested = suggestedStage(activities, dialect);
  const [picked, setPicked] = useState<number | null>(null);
  const [game, setGame] = useState<{ stage: number; key: number } | null>(null);
  const stage = picked ?? suggested;
  const rounds = useMemo(() => (game ? makeRounds(game.stage, dialect) : []), [game, dialect]);
  const start = (at: number) => setGame({ stage: at, key: (game?.key ?? 0) + 1 });

  if (game) {
    return (
      <>
        <title>Tone Sniper · VietLearn Pro</title>
        <h1 className="mb-6 text-3xl">Tone Sniper</h1>
        <Quiz
          key={game.key}
          rounds={rounds}
          question="Which tone did you hear?"
          onFinish={(correct) => void award('game', `sniper:${dialect}:${game.stage}`, Math.round((SNIPER_XP * correct) / SNIPER_ROUNDS))}
          after={(misses) => {
            const pair = mixUps(misses, dialect);
            const last = game.stage === SNIPER_STAGES.length;
            const passed = misses.length <= 2;
            return (
              <>
                {pair && <p className="mt-3">The pair to listen for next: <Vi className="font-semibold">{pair}</Vi>.</p>}
                <div className="mt-6 flex flex-wrap gap-3">
                  {passed && !last && <Button onClick={() => start(game.stage + 1)}>Try the next stage</Button>}
                  <Button variant={passed && !last ? 'quiet' : 'primary'} onClick={() => start(game.stage)}>Play again</Button>
                  <ButtonLink variant="quiet" to="/learn/tones">Study the tones</ButtonLink>
                </div>
              </>
            );
          }}
        />
      </>
    );
  }

  return (
    <>
      <title>Tone Sniper · VietLearn Pro</title>
      <PageHeader title="Tone Sniper">
        Hear a word, name its tone. Ten words, about a minute. You don’t need to know what they mean.
      </PageHeader>
      <div className="max-w-xl">
        <Choices
          legend="Stage"
          name="stage"
          value={stage}
          onChange={setPicked}
          options={SNIPER_STAGES.map((s) => ({
            value: s.id,
            label: s.title,
            detail: `${stageTones(s.id, dialect).length} sounds${s.id === suggested ? ' · Suggested for you' : ''}`,
          }))}
        />
        {dialect === 'south' && <p className="mt-4 text-muted">In the South <Vi>hỏi</Vi> and <Vi>ngã</Vi> sound the same, so here they count as one.</p>}
        <Button className="mt-6 w-full sm:w-auto" onClick={() => start(stage)}>Start</Button>
      </div>
    </>
  );
}
