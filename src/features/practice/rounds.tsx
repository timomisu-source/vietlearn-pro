import type { Lexeme } from '@/content/deck';
import type { Dialect } from '@/content/types';
import { Speak } from '@/design/Speak';
import { Vi } from '@/design/ui';
import type { Question } from '@/engine/quiz';
import { hasClip, say, vietnameseVoice } from '@/services/audio';
import type { Round } from './Quiz';

export const Panel = ({ children }: { children: React.ReactNode }) => (
  <div className="lacquer-panel flex min-h-28 items-center justify-between gap-4 rounded-2xl p-6">{children}</div>
);

export const Answer = ({ item, dialect }: { item: Lexeme; dialect: Dialect }) => (
  <p className="flex items-center justify-between gap-3">
    <span><Vi className="font-display text-xl font-bold">{item[dialect]}</Vi><span className="block">{item.en}</span></span>
    <Speak line={{ id: item.id, text: item[dialect], dialect }} slow />
  </p>
);

/** A multiple-choice question about one word. */
export function toRound({ item, mode: asked, options }: Question, dialect: Dialect): Round {
  const line = { id: item.id, text: item[dialect], dialect };
  // A listening question with nothing to hear can't be answered, so show the word.
  const mode = asked === 'listening' && !hasClip(line) && !vietnameseVoice() ? 'easy' : asked;
  const play = () => void say(line);
  return {
    itemId: item.id,
    ...(mode === 'listening' && { play }),
    prompt: (
      <Panel>
        {mode === 'medium' ? <span className="font-display text-2xl font-bold">{item.en}</span>
          : mode === 'listening' ? <span className="text-lg">Listen. What does it mean?</span>
          : <Vi className="font-display text-3xl font-bold">{item[dialect]}</Vi>}
        {mode !== 'medium' && <Speak line={line} slow tone="panel" />}
      </Panel>
    ),
    options: options.map((o) => ({ id: o.id, label: mode === 'medium' ? <Vi className="font-display text-lg font-bold">{o[dialect]}</Vi> : o.en })),
    answer: item.id,
    explain: () => <Answer item={item} dialect={dialect} />,
  };
}
