import { useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { award } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { NotFound } from '@/app/errors';
import { clipId, covered, LESSONS, PASS, PASS_XP, TESTS, type LevelTest } from '@/content/lessons';
import { Speak } from '@/design/Speak';
import { Teacher } from '@/design/Teacher';
import { Button, ButtonLink, PageHeader, Vi } from '@/design/ui';
import { shuffle } from '@/engine/practice';
import { say } from '@/services/audio';
import { Quiz, type Round } from '@/features/practice/Quiz';
import { Panel } from '@/features/practice/rounds';

export function TestPage() {
  const { id } = useParams();
  const test = TESTS.find((t) => t.id === id);
  return test ? <View key={test.id} test={test} /> : <NotFound />;
}

const options = (texts: readonly string[], vietnamese: boolean) =>
  shuffle(texts.map((text, i) => ({ id: String(i), label: vietnamese ? <Vi className="font-display text-lg font-bold">{text}</Vi> : <span>{text}</span> })));

/** Ten questions on the words and rules, then a short conversation. */
function rounds(test: LevelTest, dialect: 'north' | 'south'): Round[] {
  const lessons = covered(test);
  const words = shuffle(lessons.flatMap((l) => l.words).map((w) => ({ ...w, said: dialect === 'south' && w.south ? w.south : w.text })));
  const asked = words.slice(0, 6).map((word, i): Round => {
    const others = shuffle(words.filter((w) => w.en !== word.en && w.said !== word.said)).slice(0, 2);
    const reverse = i % 2 === 1;
    return {
      prompt: (
        <Panel>
          {reverse ? <span className="font-display text-2xl font-bold">{word.en}</span> : <Vi className="font-display text-3xl font-bold">{word.said}</Vi>}
          {!reverse && <Speak line={{ id: clipId(word, word.said), text: word.said, dialect }} slow tone="panel" />}
        </Panel>
      ),
      options: options([word, ...others].map((w) => (reverse ? w.said : w.en)), reverse),
      answer: '0',
      itemId: word.id,
      explain: () => <p><Vi>{word.said}</Vi> means {word.en}.</p>,
    };
  });
  const rules = shuffle(lessons.flatMap((l) => l.checks)).slice(0, 4).map((check): Round => ({
    prompt: <p className="font-display text-xl font-bold">{check.prompt}</p>,
    options: options(check.options, false),
    answer: '0',
    explain: () => <p>{check.why}</p>,
  }));
  const talk = test.turns.map((turn): Round => ({
    prompt: (
      <div>
        <p className="mb-2 text-sm font-semibold text-muted">Conversation: they say</p>
        <Panel>
          <Vi className="font-display text-2xl font-bold">{turn.vi}</Vi>
          <Speak line={{ id: turn.id, text: turn.vi, dialect }} slow tone="panel" />
        </Panel>
      </div>
    ),
    play: () => void say({ id: turn.id, text: turn.vi, dialect }),
    options: options(turn.options, true),
    answer: '0',
    explain: () => <p>They said: {turn.en} {turn.why}</p>,
  }));
  return [...asked, ...rules, ...talk];
}

function View({ test }: { test: LevelTest }) {
  const dialect = useSettings((s) => s.dialect);
  const [attempt, setAttempt] = useState(0);
  const [score, setScore] = useState<number | null>(null);
  const questions = useMemo(() => (attempt ? rounds(test, dialect) : []), [test, dialect, attempt]);
  const lessons = covered(test);
  const level = LESSONS.filter((l) => l.level === test.level);
  const first = level.findIndex((l) => l.id === lessons[0]?.id) + 1;
  const following = LESSONS[LESSONS.findIndex((l) => l.id === lessons.at(-1)?.id) + 1];
  const passed = score !== null && score >= PASS;

  const finish = (correct: number) => {
    setScore(correct / questions.length);
    void award('lesson', `test:${test.id}`, correct / questions.length >= PASS ? PASS_XP : 10);
  };

  return (
    <article>
      <title>{`${test.level} test · VietLearn Pro`}</title>
      <PageHeader title={`${test.level} test: lessons ${first} to ${first + 4}`}>
        Ten questions, then a short conversation. You pass with {PASS * 100}%.
      </PageHeader>
      {attempt === 0 ? (
        <>
          <Teacher say="test" />
          <Button onClick={() => setAttempt(1)}>Start the test</Button>
        </>
      ) : (
        <Quiz
          key={attempt}
          rounds={questions}
          question="Choose one"
          onFinish={finish}
          after={() => (
            <div className="mt-4">
              <p className="font-semibold">{passed ? 'You passed.' : 'Not passed yet. Look back over the lessons and try again.'}</p>
              <p className="mt-4 flex flex-wrap gap-3">
                {passed && following && <ButtonLink to={`/learn/${following.id}`}>Next: {following.title}</ButtonLink>}
                <Button variant={passed ? 'quiet' : 'primary'} onClick={() => { setScore(null); setAttempt(attempt + 1); }}>Take it again</Button>
                <ButtonLink to="/learn" variant="quiet">All lessons</ButtonLink>
              </p>
            </div>
          )}
        />
      )}
    </article>
  );
}
