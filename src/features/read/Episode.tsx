import { Play, Square } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { award } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { NotFound } from '@/app/errors';
import { EPISODES, type Episode } from '@/content/library';
import { Speak } from '@/design/Speak';
import { Button, ButtonLink, PageHeader, Vi } from '@/design/ui';
import { Quiz } from '@/features/practice/Quiz';
import { say, stopAudio } from '@/services/audio';
import { questionRounds } from './Reading';

export function EpisodePage() {
  const { id } = useParams();
  const episode = EPISODES.find((e) => e.id === id);
  return episode ? <View key={episode.id} episode={episode} /> : <NotFound />;
}

function View({ episode }: { episode: Episode }) {
  const dialect = useSettings((s) => s.dialect);
  const [current, setCurrent] = useState<number | null>(null);
  const [text, setText] = useState(false);
  const [english, setEnglish] = useState(false);
  const run = useRef(0);
  const rounds = useMemo(() => questionRounds(episode.questions), [episode]);

  useEffect(() => () => { run.current += 1; stopAudio(); }, []);

  const stop = () => { run.current += 1; stopAudio(); setCurrent(null); };
  const playAll = async () => {
    const mine = ++run.current;
    for (const [i, line] of episode.lines.entries()) {
      setCurrent(i);
      const heard = await say({ id: line.id, text: line.vi, dialect, speaker: line.speaker });
      if (run.current !== mine) return;
      // With no sound at all, leave time to read the line.
      await new Promise((r) => setTimeout(r, heard === 'none' ? 1800 : 450));
      if (run.current !== mine) return;
    }
    setCurrent(null);
  };

  return (
    <article className="max-w-2xl">
      <title>{`${episode.title} · VietLearn Pro`}</title>
      <PageHeader title={<Vi>{episode.heading}</Vi>}>{episode.summary} · Level {episode.level}</PageHeader>
      <div className="lacquer-panel flex flex-wrap items-center gap-4 rounded-2xl p-5">
        {current === null
          ? <Button variant="onPanel" onClick={() => void playAll()}><Play aria-hidden="true" size={18} /> Play the episode</Button>
          : <Button variant="onPanel" onClick={stop}><Square aria-hidden="true" size={18} /> Stop</Button>}
        <span>Listen once without reading, then check.</span>
      </div>
      <div className="my-4 flex flex-wrap gap-x-6">
        {[['Show Vietnamese', text, setText] as const, ['Show English', english, setEnglish] as const].map(([label, on, set]) => (
          <label key={label} className="flex min-h-11 items-center gap-3 font-semibold">
            <input type="checkbox" className="size-5 accent-lacquer" checked={on} onChange={(e) => set(e.target.checked)} /> {label}
          </label>
        ))}
      </div>
      <ol className="space-y-2">
        {episode.lines.map((line, i) => (
          <li key={line.id} className={`flex w-[92%] items-center gap-3 rounded-2xl border p-3 transition ${line.speaker === 'm' ? 'ml-auto' : ''} ${current === i ? 'border-lacquer ring-2 ring-lacquer' : 'border-line'} bg-card`}>
            <div className="min-w-0 flex-1">
              {text || english ? (
                <>
                  {text && <Vi className="block font-display text-lg font-bold">{line.vi}</Vi>}
                  {english && <span className="block text-muted">{line.en}</span>}
                </>
              ) : <span className="text-muted">{line.speaker === 'f' ? 'First voice' : 'Second voice'}, line {i + 1}</span>}
            </div>
            <Speak line={{ id: line.id, text: line.vi, dialect, speaker: line.speaker }} />
          </li>
        ))}
      </ol>
      <h2 className="mb-3 mt-9 text-2xl">What did you catch?</h2>
      <Quiz
        rounds={rounds}
        question="Choose one"
        onFinish={(correct) => void award('lesson', `episode:${episode.id}`, 10 + Math.round((10 * correct) / rounds.length))}
        after={() => <ButtonLink to="/read" className="mt-6">More episodes</ButtonLink>}
      />
    </article>
  );
}
