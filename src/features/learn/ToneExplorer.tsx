import { AudioLines, Volume2 } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import { useSettings } from '@/app/settings';
import { TONE_INFO, type ToneInfo } from '@/content/tones';
import { ToneContour } from '@/design/ToneContour';
import { Button, Choices, DIALECT_OPTIONS, PageHeader, Vi } from '@/design/ui';
import { hum, onVoicesChanged, speak, vietnameseVoice } from '@/services/audio';

export function ToneExplorer() {
  const dialect = useSettings((s) => s.dialect);
  const update = useSettings((s) => s.update);
  const hasVoice = useSyncExternalStore(onVoicesChanged, () => vietnameseVoice() !== null, () => false);
  const [message, setMessage] = useState('');

  return (
    <>
      <title>The six tones · VietLearn Pro</title>
      <PageHeader title="One syllable, six words">
        In Vietnamese the melody of a syllable is part of the word. Change the melody of <Vi>ma</Vi> and you say something else.
      </PageHeader>
      <div className="mb-8 max-w-2xl">
        <Choices
          legend="Whose accent?"
          name="dialect"
          options={DIALECT_OPTIONS}
          value={dialect}
          onChange={(value) => update({ dialect: value })}
        />
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TONE_INFO.map((tone) => (
          <ToneCard key={tone.id} tone={tone} hasVoice={hasVoice} onMessage={setMessage} />
        ))}
      </ul>
      <p role="status" className="mt-4 min-h-7 font-semibold text-lacquer">{message}</p>
      <section className="mt-6 max-w-2xl border-t border-line pt-6">
        <h2 className="text-xl">What you’re hearing</h2>
        <p className="mt-2">
          <strong>Hum</strong> plays only the melody, drawn from the pitch line on the card. It works on every device.
        </p>
        {hasVoice ? (
          <p className="mt-2">
            <strong>Word</strong> uses the Vietnamese voice on your device. We can’t tell which region it comes from, so its accent may not match the one you chose.
          </p>
        ) : (
          <p className="mt-2">
            Your device has no Vietnamese voice, so words can’t be read aloud yet. You can add one in your device’s text-to-speech or spoken content settings, then reload this page.
          </p>
        )}
      </section>
    </>
  );
}

function ToneCard({ tone, hasVoice, onMessage }: { tone: ToneInfo; hasVoice: boolean; onMessage: (text: string) => void }) {
  const dialect = useSettings((s) => s.dialect);
  const [plays, setPlays] = useState(0);
  const contour = tone.contour[dialect];

  const play = async (kind: 'hum' | 'word') => {
    onMessage('');
    setPlays((n) => n + 1);
    const ok = kind === 'hum' ? await hum(contour) : (await speak(tone.example)) === 'spoken';
    if (!ok) onMessage('That sound didn’t play. Check your volume, then try again.');
  };

  return (
    <li className="flex flex-col rounded-2xl border border-line bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-5xl font-bold"><Vi>{tone.example}</Vi></p>
          <p className="mt-1 text-muted">{tone.meaning[dialect]}</p>
        </div>
        <ToneContour contour={contour} playKey={plays} guides className="w-28 shrink-0 text-lacquer" />
      </div>
      <h2 className="mt-4 text-xl"><Vi>{tone.name}</Vi> <span className="font-sans text-base font-normal text-muted">{tone.feel}, {tone.mark}</span></h2>
      <p className="mt-2">{tone.mnemonic}</p>
      <p className="mt-2 text-sm text-muted">{contour.how}</p>
      <div className="mt-auto flex gap-2 pt-5">
        <Button variant="quiet" className="flex-1" onClick={() => void play('hum')} aria-label={`Hum the ${tone.name} tone`}>
          <AudioLines aria-hidden="true" size={18} /> Hum
        </Button>
        {hasVoice && (
          <Button variant="quiet" className="flex-1" onClick={() => void play('word')} aria-label={`Hear the word ${tone.example}, ${tone.name} tone`}>
            <Volume2 aria-hidden="true" size={18} /> Word
          </Button>
        )}
      </div>
    </li>
  );
}
