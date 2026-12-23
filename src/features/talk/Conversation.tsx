import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { award } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { NotFound } from '@/app/errors';
import { SCENARIOS, type Reply, type Scenario } from '@/content/library';
import { Lac } from '@/design/Mascot';
import { Speak } from '@/design/Speak';
import { Button, ButtonLink, PageHeader, Vi } from '@/design/ui';
import { shuffle } from '@/engine/practice';
import { say, stopAudio } from '@/services/audio';
import { cue } from '@/services/sfx';

export function ConversationPage() {
  const { id } = useParams();
  const scene = SCENARIOS.find((s) => s.id === id);
  return scene ? <View key={scene.id} scene={scene} /> : <NotFound />;
}

function View({ scene }: { scene: Scenario }) {
  const dialect = useSettings((s) => s.dialect);
  const [index, setIndex] = useState(0);
  const [tried, setTried] = useState<Reply | null>(null);
  const [slips, setSlips] = useState(0);
  const [english, setEnglish] = useState(false);
  const options = useMemo(() => scene.turns.map((t) => shuffle(t.replies)), [scene]);
  const replies = useRef<HTMLDivElement>(null);
  const feedback = useRef<HTMLParagraphElement>(null);
  const ending = useRef<HTMLParagraphElement>(null);
  const turn = scene.turns[index];
  const mine = scene.speaker === 'f' ? 'm' : 'f';

  useEffect(() => {
    if (turn) void say({ id: turn.id, text: turn.vi, dialect, speaker: scene.speaker });
  }, [turn, dialect, scene.speaker]);
  // Keyboard and screen-reader users stay with the conversation as it moves on.
  useEffect(() => {
    if (index > 0) (replies.current ?? ending.current)?.focus();
  }, [index]);
  useEffect(() => {
    if (tried) feedback.current?.scrollIntoView?.({ block: 'nearest' });
  }, [tried]);
  useEffect(() => () => stopAudio(), []);

  const choose = (reply: Reply) => {
    if (!reply.id) {
      cue('wrong');
      setTried(reply);
      setSlips(slips + 1);
      return;
    }
    cue(index + 1 === scene.turns.length ? 'win' : 'right');
    setTried(null);
    void say({ id: reply.id, text: reply.vi, dialect, speaker: mine }).then(() => undefined);
    setIndex(index + 1);
    if (index + 1 === scene.turns.length) void award('roleplay', `talk:${scene.id}`, Math.max(10, 25 - slips * 3));
  };

  const bubble = (id: string, vi: string, en: string, speaker: 'f' | 'm', you: boolean) => (
    <li key={id} className={`settle flex w-[88%] items-center gap-3 rounded-2xl border p-3 ${you ? 'ml-auto border-lacquer bg-card' : 'border-line bg-card'}`}>
      <div className="min-w-0 flex-1">
        <span className="sr-only">{you ? 'You: ' : 'They: '}</span>
        <Vi className="block font-display text-lg font-bold">{vi}</Vi>
        {english && <span className="block text-muted">{en}</span>}
      </div>
      <Speak line={{ id, text: vi, dialect, speaker }} />
    </li>
  );

  return (
    <article className="max-w-2xl">
      <title>{`${scene.title} · VietLearn Pro`}</title>
      <PageHeader title={<Vi>{scene.heading}</Vi>}>{scene.title} · Level {scene.level}</PageHeader>
      <p className="mb-3">{scene.setting}</p>
      <label className="mb-4 flex min-h-11 items-center gap-3 font-semibold">
        <input type="checkbox" className="size-5 accent-lacquer" checked={english} onChange={(e) => setEnglish(e.target.checked)} /> Show English
      </label>
      <ol className="space-y-3" aria-live="polite">
        {scene.turns.slice(0, index + 1).flatMap((t, i) => {
          const answer = t.replies.find((r) => r.id);
          return [
            bubble(t.id, t.vi, t.en, scene.speaker, false),
            i < index && answer?.id ? bubble(answer.id, answer.vi, answer.en, mine, true) : null,
          ];
        })}
      </ol>
      <div>
        {turn ? (
          <div ref={replies} tabIndex={-1} role="group" aria-label="Choose your reply" className="mt-5 grid scroll-mb-28 gap-3 outline-none">
            <p className="text-sm font-semibold text-muted">Your reply ({index + 1} of {scene.turns.length})</p>
            {options[index]?.map((reply) => (
              <button key={reply.vi} type="button" onClick={() => choose(reply)}
                className={`min-h-14 rounded-xl border bg-card px-4 py-3 text-left transition ${tried === reply ? 'nudge border-lacquer ring-2 ring-lacquer' : 'border-control hover:border-lacquer'}`}>
                <Vi className="font-display text-lg font-bold">{reply.vi}</Vi>
                {english && <span className="block text-muted">{reply.en}</span>}
              </button>
            ))}
            <div role="status">
              {tried && (
                <p ref={feedback} className="settle scroll-mb-28 rounded-xl border-l-4 border-lacquer bg-card p-4">
                  <strong className="text-lacquer">Not quite.</strong> {tried.why} <span className="block text-muted">What you picked means: {tried.en} Try another.</span>
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="settle mt-6 flex flex-wrap items-center gap-4">
            <Lac mood="cheer" className="w-20" />
            <p ref={ending} tabIndex={-1} className="scroll-mb-28 text-lg font-semibold outline-none">{slips === 0 ? 'A clean conversation. Tuyệt vời!' : 'You got there. Run it again and it’ll feel easier.'}</p>
            <Button onClick={() => { setIndex(0); setTried(null); setSlips(0); }}>Again</Button>
            <ButtonLink to="/talk" variant="quiet">More conversations</ButtonLink>
          </div>
        )}
      </div>
    </article>
  );
}
