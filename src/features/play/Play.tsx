import { Planned } from '@/design/Planned';

export const Play = () => (
  <Planned
    title="Play"
    intro="Short games that train the skills lessons can’t: a quick ear and fast recall."
    items={[
      { name: 'Tone Sniper', detail: 'Hear a word and name its tone.' },
      { name: 'Flashcard Sprint', detail: 'Clear the cards that are due today.' },
      { name: 'Sentence Builder', detail: 'Put the words in order and see why it works.' },
      { name: 'Fill the gap', detail: 'Choose the word that completes the sentence.' },
      { name: 'Trivia', detail: 'Food, history and vocabulary in one quiz.' },
    ]}
  />
);
