import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { award, learn } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { NotFound } from '@/app/errors';
import { LEXEMES } from '@/content/deck';
import { READINGS, sentenceText, type Question, type Reading } from '@/content/library';
import { Speak } from '@/design/Speak';
import { ButtonLink, PageHeader, Vi } from '@/design/ui';
import { shuffle } from '@/engine/practice';
import { Quiz, type Round } from '@/features/practice/Quiz';

export const questionRounds = (questions: readonly Question[]): Round[] =>
  questions.map((q) => ({
    prompt: <p className="font-display text-xl font-bold">{q.question}</p>,
    options: shuffle(q.options).map((text) => ({ id: text, label: text })),
    answer: q.options[0] ?? '',
    explain: () => <p>{q.why}</p>,
  }));

export function ReadingPage() {
  const { id } = useParams();
  const reading = READINGS.find((r) => r.id === id);
  return reading ? <View key={reading.id} reading={reading} /> : <NotFound />;
}

function View({ reading }: { reading: Reading }) {
  const dialect = useSettings((s) => s.dialect);
  const [english, setEnglish] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  // A tap anywhere else, or Escape, closes the meaning.
  useEffect(() => {
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !(event.target instanceof Element && event.target.closest('[aria-expanded]'))) setOpen(null);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close); };
  }, []);
  const rounds = useMemo(() => questionRounds(reading.questions), [reading]);

  const tap = (key: string, word: string) => {
    setOpen(open === key ? null : key);
    // A word looked up is a word worth keeping.
    const found = LEXEMES.find((l) => l[dialect].toLocaleLowerCase('vi') === word.toLocaleLowerCase('vi'));
    if (found) void learn([found.id]);
  };

  return (
    <article className="max-w-2xl">
      <title>{`${reading.title} · VietLearn Pro`}</title>
      <PageHeader title={<Vi>{reading.heading}</Vi>}>{reading.title} · Level {reading.level}</PageHeader>
      <label className="mb-5 flex min-h-11 items-center gap-3 font-semibold">
        <input type="checkbox" className="size-5 accent-lacquer" checked={english} onChange={(e) => setEnglish(e.target.checked)} />
        Show English
      </label>
      <ol className="space-y-4">
        {reading.sentences.map((s) => (
          <li key={s.id} className="flex items-start gap-3 border-b border-line pb-4">
            <div className="min-w-0 flex-1">
              <p lang="vi" className="font-display text-xl leading-loose">
                {s.parts.map((p, i) => {
                  const key = `${s.id}-${i}`;
                  return (
                    <span key={key} className="relative mr-1.5 inline-block">
                      <button type="button" aria-expanded={open === key} onClick={() => tap(key, p.vi)}
                        className={`rounded-md px-0.5 underline decoration-dotted decoration-1 underline-offset-8 ${open === key ? 'bg-lacquer text-on-lacquer' : 'decoration-control'}`}>
                        {p.vi}
                      </button>
                      {open === key && <span lang="en" role="status" className="settle pointer-events-none absolute left-0 top-full z-10 w-max max-w-56 rounded-lg border border-line bg-card px-3 py-1.5 font-sans text-base leading-snug shadow-lg">{p.en}</span>}
                    </span>
                  );
                })}
              </p>
              {english && <p className="mt-1 text-muted">{s.en}</p>}
            </div>
            <Speak line={{ id: s.id, text: sentenceText(s.parts), dialect }} />
          </li>
        ))}
      </ol>
      <h2 className="mb-3 mt-9 text-2xl">Did you follow?</h2>
      <Quiz
        rounds={rounds}
        question="Choose one"
        onFinish={(correct) => void award('lesson', `read:${reading.id}`, 10 + Math.round((10 * correct) / rounds.length))}
        after={() => <ButtonLink to="/read" className="mt-6">More to read</ButtonLink>}
      />
    </article>
  );
}
