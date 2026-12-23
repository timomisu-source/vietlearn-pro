import { AudioLines, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSettings } from '@/app/settings';
import { WORDS } from '@/content/library';
import { TONE_INFO, type ToneInfo } from '@/content/tones';
import type { Dialect } from '@/content/types';
import { useDeviceVoice } from '@/design/Speak';
import { ToneContour } from '@/design/ToneContour';
import { Button, ButtonLink, PageHeader, Vi } from '@/design/ui';
import { hasClip, hum, preload, say, type Speaker } from '@/services/audio';
import { stripTone, toneOf } from '@/engine/vietnamese';

const ACCENTS = [{ value: 'south', label: 'Southern' }, { value: 'north', label: 'Northern' }] as const;
const SPEAKERS = [{ value: 'f', label: 'Woman' }, { value: 'm', label: 'Man' }] as const;

export function ToneExplorer() {
  const dialect = useSettings((s) => s.dialect);
  const update = useSettings((s) => s.update);
  const [speaker, setSpeaker] = useState<Speaker>('f');
  const [message, setMessage] = useState('');

  useEffect(() => preload(WORDS.map(({ id }) => ({ id, dialect, speaker }))), [dialect, speaker]);

  return (
    <>
      <title>The six tones · VietLearn Pro</title>
      <PageHeader title="One syllable, six words">
        In Vietnamese the melody of a syllable is part of the word. Change the melody of <Vi>ma</Vi> and you say something else.
      </PageHeader>
      <div className="mb-7 flex flex-wrap gap-x-8 gap-y-4">
        <Switch legend="Accent" name="dialect" options={ACCENTS} value={dialect} onChange={(value) => update({ dialect: value })} />
        <Switch legend="Voice" name="speaker" options={SPEAKERS} value={speaker} onChange={setSpeaker} />
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TONE_INFO.map((tone) => <ToneCard key={tone.id} tone={tone} dialect={dialect} speaker={speaker} onMessage={setMessage} />)}
      </ul>
      <p role="status" className="mt-4 min-h-7 font-semibold text-lacquer">{message}</p>
      <section className="lacquer-panel mt-4 flex flex-wrap items-center justify-between gap-5 rounded-2xl p-6">
        <div>
          <h2 className="text-2xl">Can you tell them apart?</h2>
          <p className="mt-1">Tone Sniper starts with the three easiest.</p>
        </div>
        <ButtonLink to="/play/tone-sniper" variant="onPanel">Test your ear</ButtonLink>
      </section>
      <section className="mt-10 max-w-2xl">
        <h2 className="text-xl">What you’re hearing</h2>
        <p className="mt-2"><strong>Hear</strong> plays a computer voice made to speak with the accent you chose. If a word has no recording, your device’s own Vietnamese voice reads it, and its accent may differ.</p>
        <p className="mt-2"><strong>Hum</strong> plays only the melody, drawn from the line on the card.</p>
      </section>
    </>
  );
}

function Switch<T extends string>({ legend, name, options, value, onChange }: {
  legend: string;
  name: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold">{legend}</legend>
      <div className="inline-flex rounded-xl border border-control bg-card p-1">
        {options.map((option) => (
          <label key={option.value} className="flex min-h-11 items-center rounded-lg px-4 font-semibold transition has-checked:bg-lacquer has-checked:text-on-lacquer has-focus-visible:outline-3 has-focus-visible:outline-jade">
            <input type="radio" name={name} className="sr-only" checked={value === option.value} onChange={() => onChange(option.value)} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface CardProps {
  tone: ToneInfo;
  dialect: Dialect;
  speaker: Speaker;
  onMessage: (text: string) => void;
}

function ToneCard({ tone, dialect, speaker, onMessage }: CardProps) {
  const [plays, setPlays] = useState(0);
  const deviceVoice = useDeviceVoice();
  const contour = tone.contour[dialect];
  const words = WORDS.filter((w) => toneOf(w.text) === tone.id);
  const example = words.find((w) => w.text === tone.example);
  const playable = (id: string) => deviceVoice || hasClip({ id, dialect });
  const more = words.filter((w) => stripTone(w.text) !== 'ma' && playable(w.id));

  const play = async (sound: () => Promise<boolean>) => {
    onMessage('');
    setPlays((n) => n + 1);
    if (!(await sound())) onMessage('That sound didn’t play. Check your volume and connection, then try again.');
  };
  // Tapping another word stops the first one, which isn't a failure worth reporting.
  const hear = (id: string, text: string) => () => play(async () => (await say({ id, text, dialect, speaker })) !== 'none' || navigator.onLine);

  return (
    <li className="flex flex-col rounded-2xl border border-line bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-5xl font-bold"><Vi>{tone.example}</Vi></p>
          <p className="mt-1 text-muted">{tone.meaning[dialect]}</p>
        </div>
        <ToneContour contour={contour} playKey={plays} guides className="w-28 shrink-0 text-lacquer" />
      </div>
      <h2 className="mt-3 text-xl"><Vi>{tone.name}</Vi> <span className="font-sans text-base font-normal text-muted">{tone.feel}, {tone.mark}</span></h2>
      <p className="mt-2">{tone.mnemonic}</p>
      <p className="mt-2 text-sm text-muted">{contour.how}</p>
      <div className="mt-auto flex gap-2 pt-4">
        {example && playable(example.id) && (
          <Button className="flex-1" onClick={() => void hear(example.id, example.text)()} aria-label={`Hear the word ${tone.example}, ${tone.name} tone`}>
            <Volume2 aria-hidden="true" size={18} /> Hear
          </Button>
        )}
        <Button variant="quiet" className="flex-1" onClick={() => void play(() => hum(contour))} aria-label={`Hum the ${tone.name} tone`}>
          <AudioLines aria-hidden="true" size={18} /> Hum
        </Button>
      </div>
      {more.length > 0 && (
        <ul aria-label={`More words with ${tone.name}`} className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
          {more.map((word) => (
            <li key={word.id}>
              <button type="button" onClick={() => void hear(word.id, word.text)()} className="min-h-11 rounded-lg bg-paper px-3 text-left text-sm transition hover:text-lacquer active:scale-95">
                <Vi className="font-semibold">{word.text}</Vi> <span className="text-muted">{word.en}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
