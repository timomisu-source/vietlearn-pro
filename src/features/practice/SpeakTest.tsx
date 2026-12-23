/** Listen, repeat, and compare your tone shape with the model. Nothing leaves the device. */
import { Mic, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { award } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { PHRASES, VOCAB, WORDS } from '@/content/library';
import type { Dialect } from '@/content/types';
import { Lac } from '@/design/Mascot';
import { Speak } from '@/design/Speak';
import { Button, ButtonLink, PageHeader, Vi } from '@/design/ui';
import { contourOf, likeness } from '@/engine/pitch';
import { shuffle } from '@/engine/practice';
import { clipData, stopAudio } from '@/services/audio';

const itemsFor = (dialect: Dialect) => [
  ...WORDS.map((w) => ({ id: w.id, text: w.text, en: w.en })),
  ...PHRASES.slice(0, 8).map((p) => ({ id: p.id, text: p[dialect], en: p.en })),
  ...VOCAB.slice(0, 40).map((w) => ({ id: w.id, text: dialect === 'south' ? (w.south ?? w.text) : w.text, en: w.en })),
];

async function shapeOf(data: ArrayBuffer): Promise<number[] | null> {
  const context = new AudioContext();
  try {
    const buffer = await context.decodeAudioData(data);
    return contourOf(buffer.getChannelData(0), buffer.sampleRate);
  } finally {
    void context.close();
  }
}

export function SpeakTest() {
  const dialect = useSettings((s) => s.dialect);
  const [items] = useState(() => shuffle(itemsFor(dialect)));
  const [index, setIndex] = useState(0);
  const item = items[index % items.length] ?? items[0];
  const [state, setState] = useState<'idle' | 'recording' | 'working'>('idle');
  const [result, setResult] = useState<{ mine: number[]; model: number[] | null; url: string } | null>(null);
  const [problem, setProblem] = useState('');
  const recorder = useRef<MediaRecorder | null>(null);
  const alive = useRef(true);
  const asking = useRef(false);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (recorder.current?.state === 'recording') recorder.current.stop();
    };
  }, []);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result.url); }, [result]);

  if (!item) return null;

  const record = async () => {
    setProblem('');
    setResult(null);
    stopAudio();
    // One request at a time, so a double tap can't leave a second microphone open.
    if (asking.current) return;
    asking.current = true;
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setProblem('I couldn’t use the microphone here. Allow it in your browser, or open the app on its own website.');
      return;
    } finally {
      asking.current = false;
    }
    const release = () => stream.getTracks().forEach((t) => t.stop());
    if (!alive.current) return release();
    const chunks: Blob[] = [];
    let rec: MediaRecorder;
    try {
      rec = new MediaRecorder(stream);
    } catch {
      release();
      setProblem('This browser can’t record audio.');
      return;
    }
    recorder.current = rec;
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.onstop = async () => {
      release();
      if (!alive.current) return;
      setState('working');
      try {
        const blob = new Blob(chunks, { type: rec.mimeType });
        const mine = await shapeOf(await blob.arrayBuffer());
        const data = await clipData({ id: item.id, dialect });
        const model = data ? await shapeOf(data) : null;
        if (!alive.current) return;
        if (!mine) setProblem('I couldn’t hear a clear voice. Try a bit closer to the microphone.');
        else {
          setResult({ mine, model, url: URL.createObjectURL(blob) });
          void award('game', 'speaking', 10);
        }
      } catch {
        setProblem('That recording couldn’t be read. Please try again.');
      }
      setState('idle');
    };
    try {
      rec.start();
    } catch {
      release();
      setProblem('This browser can’t record audio.');
      return;
    }
    setState('recording');
    setTimeout(() => { if (rec.state === 'recording') rec.stop(); }, 5000);
  };

  const score = result?.model ? likeness(result.model, result.mine) : null;
  return (
    <>
      <title>Speaking test · VietLearn Pro</title>
      <PageHeader title="Listen and repeat">Hear it, say it, and see how your tone’s shape compares. Your recording stays on this device and isn’t saved.</PageHeader>
      <section className="max-w-xl">
        <div className="lacquer-panel flex items-center justify-between gap-4 rounded-2xl p-6">
          <span><Vi className="block font-display text-3xl font-bold">{item.text}</Vi>{item.en}</span>
          <Speak line={{ id: item.id, text: item.text, dialect }} slow tone="panel" />
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {state === 'recording' ? (
            <Button onClick={() => recorder.current?.stop()}><Square aria-hidden="true" size={18} /> Stop</Button>
          ) : (
            <Button onClick={() => void record()} disabled={state === 'working'}><Mic aria-hidden="true" size={18} /> Record yourself</Button>
          )}
          <Button variant="quiet" onClick={() => { setIndex(index + 1); setResult(null); setProblem(''); }}>Another word</Button>
        </div>
        <p role="status" className="mt-3 font-semibold">{state === 'recording' ? 'Listening… say it now.' : problem}</p>
        {result && (
          <div className="settle mt-4 rounded-2xl border border-line bg-card p-4">
            <div className="flex items-center gap-4">
              <Lac mood={score === null || score >= 70 ? 'cheer' : 'think'} className="w-16 shrink-0" />
              <p className="text-lg font-semibold">
                {score === null ? 'There’s no model recording for this one. Here’s your shape.' : score >= 70 ? `Close match: ${score} out of 100.` : `${score} out of 100. Listen again and copy the rise and fall.`}
              </p>
            </div>
            <Shape model={result.model} mine={result.mine} />
            <p className="text-sm text-muted">Gold is the model, red is you. This compares only pitch, not your vowels or consonants.</p>
            <audio controls src={result.url} className="mt-3 w-full">Your recording</audio>
          </div>
        )}
        <ButtonLink to="/practice" variant="quiet" className="mt-6">Back to practice</ButtonLink>
      </section>
    </>
  );
}

function Shape({ model, mine }: { model: number[] | null; mine: number[] }) {
  const path = (values: number[]) =>
    values.map((v, i) => `${i ? 'L' : 'M'}${(i / (values.length - 1)) * 300} ${60 - Math.max(-9, Math.min(9, v)) * 6}`).join('');
  return (
    <svg viewBox="-4 0 308 120" role="img" aria-label="Pitch shape of the model and of your recording" className="my-3 w-full">
      <path d="M0 60H300" stroke="currentColor" opacity={0.2} strokeDasharray="4 6" />
      {model && <path d={path(model)} fill="none" stroke="#c8962e" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />}
      <path d={path(mine)} fill="none" stroke="#a3212b" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
