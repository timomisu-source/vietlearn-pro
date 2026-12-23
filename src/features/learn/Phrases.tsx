import { useMemo, useState } from 'react';
import { award } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { PHRASE_GROUPS, PHRASES, type Phrase, type PhraseGroup } from '@/content/library';
import type { Dialect } from '@/content/types';
import { Speak, useDeviceVoice } from '@/design/Speak';
import { Button, PageHeader, Vi } from '@/design/ui';
import { Quiz, type Round } from '@/features/practice/Quiz';
import { choicesFor, shuffle } from '@/engine/practice';
import { hasClip, say } from '@/services/audio';

const lineOf = (phrase: Phrase, dialect: Dialect) => ({ id: phrase.id, text: phrase[dialect], dialect });
const ACCENT = { north: 'Northern', south: 'Southern' } as const;

function makeRounds(phrases: readonly Phrase[], dialect: Dialect, audible: boolean): Round[] {
  return shuffle(phrases).map((phrase) => {
    const line = lineOf(phrase, dialect);
    const play = () => void say(line);
    const heard = audible || hasClip(line);
    return {
      ...(heard && { play }),
      prompt: (
        <div className="lacquer-panel flex items-center justify-between gap-4 rounded-2xl p-6">
          {/* Listening first: the words appear with the answer. */}
          {heard ? <span className="text-lg">Listen. What does it mean?</span> : <Vi className="font-display text-2xl font-bold">{phrase[dialect]}</Vi>}
          <Speak line={line} slow tone="panel" />
        </div>
      ),
      options: choicesFor(phrase, PHRASES).map((p) => ({ id: p.id, label: p.en })),
      answer: phrase.id,
      itemId: phrase.id,
      explain: () => (
        <p>
          <Vi className="font-display text-xl font-bold">{phrase[dialect]}</Vi>
          <span className="block">{phrase.en}</span>
        </p>
      ),
    };
  });
}

export function Phrases() {
  const { dialect, reason } = useSettings();
  const [group, setGroup] = useState<PhraseGroup>(reason === 'travel' ? 'around' : 'meet');
  const [round, setRound] = useState(0);
  const deviceVoice = useDeviceVoice();
  const phrases = PHRASES.filter((p) => p.group === group);
  const rounds = useMemo(
    () => (round > 0 ? makeRounds(PHRASES.filter((p) => p.group === group), dialect, deviceVoice) : []),
    [round, group, dialect, deviceVoice],
  );

  return (
    <>
      <title>First phrases · VietLearn Pro</title>
      <PageHeader title="First phrases">
        Say these on day one. They’re in the {ACCENT[dialect]} accent, with the other accent’s wording where it differs.
      </PageHeader>
      <div role="group" aria-label="Situation" className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {PHRASE_GROUPS.map(({ id, title }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === group}
            onClick={() => { setGroup(id); setRound(0); }}
            className="min-h-12 shrink-0 rounded-full border border-control bg-card px-5 font-semibold transition aria-pressed:border-lacquer aria-pressed:bg-lacquer aria-pressed:text-on-lacquer"
          >
            {title}
          </button>
        ))}
      </div>
      {round > 0 ? (
        <Quiz
          key={`${group}-${round}`}
          rounds={rounds}
          question="What does it mean?"
          onFinish={(correct) => void award('lesson', `phrases:${group}`, Math.round((20 * correct) / rounds.length))}
          after={() => (
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => setRound(0)}>Back to the phrases</Button>
              <Button variant="quiet" onClick={() => setRound(round + 1)}>Go again</Button>
            </div>
          )}
        />
      ) : (
        <>
          <ul className="divide-y divide-line border-y border-line">
            {phrases.map((phrase) => <PhraseRow key={phrase.id} phrase={phrase} dialect={dialect} />)}
          </ul>
          <Button className="mt-6 w-full sm:w-auto" onClick={() => setRound(1)}>Test yourself on these {phrases.length}</Button>
        </>
      )}
    </>
  );
}

function PhraseRow({ phrase, dialect }: { phrase: Phrase; dialect: Dialect }) {
  const other = dialect === 'north' ? 'south' : 'north';
  return (
    <li className="flex items-start justify-between gap-4 py-5">
      <div>
        <Vi className="font-display text-2xl font-bold">{phrase[dialect]}</Vi>
        <p className="font-semibold">{phrase.en}</p>
        <details className="mt-1">
          <summary className="min-h-11 py-2 text-sm font-semibold text-lacquer">Word by word</summary>
          <p className="text-muted">{phrase.literal}</p>
          <p className="mt-1">{phrase.note}</p>
          {phrase[other] !== phrase[dialect] && <p className="mt-1">{ACCENT[other]}: <Vi className="font-semibold">{phrase[other]}</Vi></p>}
        </details>
      </div>
      <Speak line={lineOf(phrase, dialect)} slow />
    </li>
  );
}
