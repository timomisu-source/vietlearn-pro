import { useMemo } from 'react';
import { useParams } from 'react-router';
import { award, learn } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { NotFound } from '@/app/errors';
import { STORIES, type Story } from '@/content/library';
import { Speak } from '@/design/Speak';
import { ButtonLink, PageHeader, Vi } from '@/design/ui';
import { Quiz } from '@/features/practice/Quiz';
import { shuffle } from '@/engine/practice';

export function StoryPage() {
  const { id } = useParams();
  const story = STORIES.find((s) => s.id === id);
  return story ? <StoryView key={story.id} story={story} /> : <NotFound />;
}

function StoryView({ story }: { story: Story }) {
  const dialect = useSettings((s) => s.dialect);
  const { check } = story;
  const rounds = useMemo(
    () => [{
      prompt: <p className="font-display text-xl font-bold">{check.question}</p>,
      options: shuffle(check.options).map((text) => ({ id: text, label: text })),
      answer: check.options[0] ?? '',
      explain: () => <p>{check.why}</p>,
    }],
    [check],
  );
  const following = STORIES[(STORIES.indexOf(story) + 1) % STORIES.length] ?? story;

  return (
    <article className="max-w-2xl">
      <title>{`${story.title} · VietLearn Pro`}</title>
      <PageHeader title={story.title}>{story.place} · {story.minutes} minute read</PageHeader>
      {story.body.map((paragraph) => <p key={paragraph} className="mb-5 text-lg leading-relaxed">{paragraph}</p>)}
      {story.perspectives && (
        <section aria-labelledby="views" className="mt-8">
          <h2 id="views" className="text-2xl">How it’s remembered</h2>
          {story.perspectives.map((p) => (
            <div key={p.who} className="mt-4 border-l-4 border-control pl-4">
              <h3 className="text-lg">{p.who}</h3>
              <p className="mt-1">{p.body}</p>
            </div>
          ))}
        </section>
      )}
      <h2 className="mt-9 text-2xl">Words from this story</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {story.words.map((word) => (
          <li key={word.id} className="flex min-h-18 items-center justify-between gap-4 py-3">
            <span><Vi className="font-display text-xl font-bold">{word.text}</Vi><span className="block text-muted">{word.en}</span></span>
            <Speak line={{ id: word.id, text: word.text, dialect }} slow />
          </li>
        ))}
      </ul>
      <h2 className="mb-3 mt-9 text-2xl">Did it stick?</h2>
      <Quiz
        rounds={rounds}
        question="Choose one"
        ending="Story finished"
        onFinish={(correct) => {
          void award('culture', `story:${story.id}`, correct ? 15 : 10);
          void learn(story.words.map((w) => w.id));
        }}
        after={() => <ButtonLink to={`/explore/${following.id}`} className="mt-6">Next: {following.title}</ButtonLink>}
      />
      <h2 className="mt-10 text-xl">Sources</h2>
      <ul className="mt-2 space-y-1">
        {story.sources.map((source) => (
          <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="inline-block py-1 text-jade underline underline-offset-4">{source.name}</a></li>
        ))}
      </ul>
    </article>
  );
}
