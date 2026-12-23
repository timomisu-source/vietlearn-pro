import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { award, learn } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { NotFound } from '@/app/errors';
import { clipId, LESSONS, testAfter, type Lesson } from '@/content/lessons';
import { Petals } from '@/design/Petals';
import { Speak } from '@/design/Speak';
import { Teacher } from '@/design/Teacher';
import { Button, ButtonLink, PageHeader, Vi } from '@/design/ui';
import { shuffle } from '@/engine/practice';
import { say, stopAudio } from '@/services/audio';
import { Quiz, type Round } from '@/features/practice/Quiz';

export function LessonPage() {
  const { id } = useParams();
  const lesson = LESSONS.find((l) => l.id === id);
  return lesson ? <View key={lesson.id} lesson={lesson} /> : <NotFound />;
}

const STAGES = ['Meet the words', 'How it works', 'Check yourself', 'Build it'] as const;

function View({ lesson }: { lesson: Lesson }) {
  const dialect = useSettings((s) => s.dialect);
  const [stage, setStage] = useState(0);
  const [built, setBuilt] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const level = LESSONS.filter((l) => l.level === lesson.level);
  const number = level.indexOf(lesson) + 1;
  const following = LESSONS[LESSONS.indexOf(lesson) + 1];
  const finished = stage >= STAGES.length;
  const test = testAfter(lesson);

  useEffect(() => {
    if (stage > 0) heading.current?.focus();
  }, [stage]);
  useEffect(() => () => stopAudio(), []);

  const rounds = useMemo<Round[]>(() => {
    const spoken = lesson.words.map((w) => ({ ...w, said: dialect === 'south' && w.south ? w.south : w.text }));
    const meaning: Round[] = shuffle(spoken).slice(0, 2).map((word) => ({
      prompt: <p className="font-display text-3xl font-bold"><Vi>{word.said}</Vi></p>,
      play: () => void say({ id: clipId(word, word.said), text: word.said, dialect }),
      options: shuffle([word, ...shuffle(spoken.filter((w) => w.en !== word.en)).slice(0, 2)]).map((w) => ({ id: w.id, label: <span>{w.en}</span> })),
      answer: word.id,
      itemId: word.id,
      explain: () => <p><Vi>{word.said}</Vi> means {word.en}.</p>,
    }));
    const written: Round[] = lesson.checks.map((check) => {
      const options = check.options.map((text, i) => ({ id: String(i), label: <span>{text}</span> }));
      return {
        prompt: <p className="font-display text-xl font-bold">{check.prompt}</p>,
        options: shuffle(options),
        answer: '0',
        explain: () => <p>{check.why}</p>,
      };
    });
    return [...written, ...meaning];
  }, [lesson, dialect]);

  const finish = () => {
    setStage(STAGES.length);
    void learn(lesson.words.map((w) => w.id));
    void award('lesson', `lesson:${lesson.id}`, 20);
  };
  const nextBuild = () => (built + 1 === lesson.builds.length ? finish() : setBuilt(built + 1));
  const build = lesson.builds[built];

  return (
    <article>
      <title>{`${lesson.title} · VietLearn Pro`}</title>
      <PageHeader title={lesson.title}>
        {lesson.level} · Lesson {number} of {level.length}. {lesson.canDo}
      </PageHeader>

      {!finished && (
        <div aria-hidden="true" className="mb-6 flex max-w-xl gap-1">
          {STAGES.map((name, i) => <span key={name} className={`h-1.5 flex-1 rounded-full ${i < stage ? 'bg-leaf' : i === stage ? 'bg-lacquer' : 'bg-line'}`} />)}
        </div>
      )}
      <h2 ref={heading} tabIndex={-1} className="mb-4 text-2xl outline-none">{finished ? 'Lesson complete' : STAGES[stage]}</h2>

      {!finished && <Teacher say={(['words', 'notes', 'check', 'build'] as const)[stage] ?? 'words'} mood={stage === 2 ? 'think' : 'hello'} />}

      {stage === 0 && (
        <div className="settle max-w-xl">
          <p className="font-semibold">{lesson.hook.title}</p>
          <p className="mt-1">{lesson.hook.body}</p>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {lesson.words.map((word) => {
              const said = dialect === 'south' && word.south ? word.south : word.text;
              return (
                <li key={word.id} className="flex items-center justify-between gap-4 py-3">
                  <span>
                    <Vi className="block font-display text-2xl font-bold">{said}</Vi>
                    <span className="text-muted">{word.en}</span>
                  </span>
                  <Speak line={{ id: clipId(word, said), text: said, dialect }} slow />
                </li>
              );
            })}
          </ul>
          <Button className="mt-6 w-full sm:w-auto" onClick={() => setStage(1)}>Next: how it works</Button>
        </div>
      )}

      {stage === 1 && (
        <div className="settle max-w-xl">
          {lesson.notes.map((note) => (
            <section key={note.title} className="rounded-xl border-l-4 border-leaf bg-card p-4">
              <h3 className="font-semibold">{note.title}</h3>
              <p className="mt-1">{note.body}</p>
            </section>
          ))}
          <Button className="mt-6 w-full sm:w-auto" onClick={() => setStage(2)}>Next: check yourself</Button>
        </div>
      )}

      {stage === 2 && (
        <Quiz rounds={rounds} question="Choose one" onFinish={() => undefined} after={() => <Button className="mt-5" onClick={() => setStage(3)}>Next: build it</Button>} />
      )}

      {stage === 3 && build && <Build key={build.id} build={build} onDone={nextBuild} last={built + 1 === lesson.builds.length} />}

      {finished && (
        <div className="settle max-w-xl">
          <Petals />
          <Teacher say="done" mood="proud" />
          <p className="text-lg">{lesson.recap}</p>
          <p className="mt-2 text-muted">{lesson.words.length} words are now in your flashcards.</p>
          <p className="mt-5 flex flex-wrap gap-3">
            {test && <ButtonLink to={`/test/${test.id}`}>Take the test on these five lessons</ButtonLink>}
            {following && <ButtonLink to={`/learn/${following.id}`} variant={test ? 'quiet' : 'primary'}>Next: {following.title}</ButtonLink>}
            <ButtonLink to="/learn" variant="quiet">All lessons</ButtonLink>
          </p>
        </div>
      )}
    </article>
  );
}

/** Tap the pieces into order. A wrong order can be tried again. */
function Build({ build, onDone, last }: { build: Lesson['builds'][number]; onDone: () => void; last: boolean }) {
  const dialect = useSettings((s) => s.dialect);
  const tiles = useMemo(() => shuffle(build.parts.map((text, i) => ({ text, i }))), [build]);
  const [picked, setPicked] = useState<number[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const answer = build.parts.join(' ');
  const made = picked.map((i) => build.parts[i]).join(' ');
  const full = picked.length === build.parts.length;
  const right = full && (made === answer || (build.also?.includes(made) ?? false));
  const group = useRef<HTMLDivElement>(null);
  // A used piece disappears, so hand focus to the next one for keyboard users.
  useEffect(() => {
    if (picked.length && document.activeElement === document.body) group.current?.querySelector('button')?.focus();
  }, [picked]);

  useEffect(() => {
    if (!right) return;
    next.current?.focus();
    void say({ id: build.id, text: answer, dialect });
  }, [right, build.id, answer, dialect]);

  const tile = 'min-h-11 rounded-lg border border-control bg-card px-4 py-2 font-display text-lg font-bold';
  return (
    <div className="settle max-w-xl">
      <p>Say in Vietnamese: <strong>{build.en}</strong></p>
      <div aria-label="Your sentence" role="group" className="mt-4 flex min-h-16 flex-wrap items-center gap-2 border-b-2 border-line pb-2">
        {picked.map((i) => (
          <button key={i} type="button" lang="vi" className={tile} aria-label={`Remove ${build.parts[i] ?? ''}`} onClick={() => setPicked(picked.filter((p) => p !== i))}>
            {build.parts[i]}
          </button>
        ))}
      </div>
      <div ref={group} role="group" aria-label="Pieces" className="mt-4 flex flex-wrap gap-2">
        {tiles.filter((t) => !picked.includes(t.i)).map((t) => (
          <button key={t.i} type="button" lang="vi" className={tile} onClick={() => setPicked([...picked, t.i])}>{t.text}</button>
        ))}
      </div>
      <div role="status" className="mt-4">
        {right && <p className="rounded-xl border-l-4 border-jade bg-card p-4">Yes, that’s it. {build.why}</p>}
        {full && !right && (
          <div className="rounded-xl border-l-4 border-lacquer bg-card p-4">
            <Teacher say="wrong" turn={2} mood="think" />
            <p><span className="font-semibold text-lacquer">✗ </span><Vi className="line-through">{made}</Vi></p>
            <p><span className="font-semibold text-jade">✓ </span><Vi className="font-bold">{answer}</Vi></p>
            <p className="mt-1">{build.why} Tap a piece to take it back and try it.</p>
          </div>
        )}
      </div>
      {right && <Button ref={next} className="mt-4 w-full scroll-mb-28 sm:w-auto" onClick={onDone}>{last ? 'Finish lesson' : 'Next'}</Button>}
    </div>
  );
}
