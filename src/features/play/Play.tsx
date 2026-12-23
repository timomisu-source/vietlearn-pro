import { ArrowRight } from 'lucide-react';
import { ComingList } from '@/design/Planned';
import { ButtonLink, PageHeader } from '@/design/ui';
import { TONE_INFO } from '@/content/tones';
import { ToneContour } from '@/design/ToneContour';
import { useSettings } from '@/app/settings';

export function Play() {
  const dialect = useSettings((s) => s.dialect);
  return (
    <>
      <title>Play · VietLearn Pro</title>
      <PageHeader title="Play">Short games that train the skills lessons can’t: a quick ear and fast recall.</PageHeader>
      <section className="lacquer-panel rounded-3xl p-6 sm:p-9">
        <div aria-hidden="true" className="flex max-w-md gap-3 text-[#e3b65a]">
          {TONE_INFO.map((tone) => <ToneContour key={tone.id} contour={tone.contour[dialect]} playKey={1} className="min-w-0 flex-1" />)}
        </div>
        <h2 className="mt-4 text-3xl">Tone Sniper</h2>
        <p className="mt-2 max-w-md text-lg">Hear a word, name its tone. Ten words, about a minute.</p>
        <ButtonLink to="/play/tone-sniper" variant="onPanel" className="mt-6">Play <ArrowRight aria-hidden="true" size={18} /></ButtonLink>
      </section>
      <ComingList
        items={[
          { name: 'Flashcard Sprint', detail: 'Clear the cards that are due today.' },
          { name: 'Sentence Builder', detail: 'Put the words in order and see why it works.' },
          { name: 'Fill the gap', detail: 'Choose the word that completes the sentence.' },
          { name: 'Trivia', detail: 'Food, history and vocabulary in one quiz.' },
        ]}
      />
    </>
  );
}
