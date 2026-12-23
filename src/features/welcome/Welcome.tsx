import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSettings, type Settings } from '@/app/settings';
import { LEVEL_PLANS } from '@/content/curriculum';
import { TONE_INFO } from '@/content/tones';
import { Drum } from '@/design/Drum';
import { Logo } from '@/design/Logo';
import { Speak } from '@/design/Speak';
import { ToneContour } from '@/design/ToneContour';
import { Button, Choices, DIALECT_OPTIONS, MINUTE_OPTIONS, Vi } from '@/design/ui';

const REASONS = [
  { value: 'family', label: 'Family or partner' },
  { value: 'travel', label: 'A trip' },
  { value: 'living', label: 'I live in Vietnam' },
  { value: 'work', label: 'Work' },
  { value: 'curious', label: 'Curiosity' },
] as const satisfies readonly { value: NonNullable<Settings['reason']>; label: string }[];

const START_OPTIONS = [
  { value: 'A0', label: 'From zero', detail: 'I’m new to Vietnamese.' },
  { value: 'A1', label: 'I know a little', detail: 'I can hear the tones and greet people.' },
  { value: 'A2', label: 'I can get by', detail: 'I order food, ask prices and chat a bit.' },
  { value: 'B1', label: 'I can hold a conversation', detail: 'I want to go further.' },
  { value: 'B2', label: 'I’m fairly fluent', detail: 'I discuss news and opinions.' },
  { value: 'C1', label: 'I’m advanced', detail: 'I want nuance and register.' },
  { value: 'C2', label: 'I’m near-native', detail: 'Literature, irony and allusion.' },
] as const;

const STEPS = 5;

export function Welcome() {
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const { dialect, dailyMinutes, startLevel, reason, update } = useSettings();
  const navigate = useNavigate();

  useEffect(() => {
    if (step > 0) heading.current?.focus();
  }, [step]);

  const next = () => {
    if (step < STEPS - 1) return setStep(step + 1);
    update({ onboarded: true });
    void navigate(startLevel === 'A0' ? '/learn/tones' : '/');
  };

  if (step === 0) {
    return (
      <main className="lacquer-panel relative isolate flex min-h-dvh overflow-hidden flex-col px-6 py-6 sm:px-12">
        <title>Welcome · VietLearn Pro</title>
        <Drum className="ambient spin absolute -bottom-52 -left-52 -z-10 size-[44rem] text-[#e3b65a] opacity-15" />
        <Logo />
        <div className="settle my-auto grid items-center gap-12 py-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="max-w-xl text-4xl sm:text-6xl">Learn the Vietnamese people actually speak.</h1>
            <p className="mt-5 max-w-lg text-lg">From your first tone to real conversation, with the food, history and everyday life behind the words.</p>
            <Button variant="onPanel" className="mt-8" onClick={next}>Get started</Button>
            <p className="mt-4 text-sm">Free, with no account. Your progress stays on this device.</p>
          </div>
          <ul aria-label="One syllable, six meanings" className="grid grid-cols-3 gap-x-6 gap-y-8">
            {TONE_INFO.map((tone) => (
              <li key={tone.id}>
                <ToneContour contour={tone.contour.north} playKey={1} className="w-full max-w-32 text-[#e3b65a]" />
                <Vi className="font-display text-3xl font-bold">{tone.example}</Vi>
                <span className="block text-sm">{tone.meaning.north.split(';')[0]}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    );
  }

  const titles = ['', 'Why Vietnamese?', 'Which accent do you want to learn?', 'Where are you starting from?', 'How much time a day?'];
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col px-6 py-6">
      <title>Set up · VietLearn Pro</title>
      <Logo />
      <div key={step} className="settle py-10">
        <p className="text-sm font-semibold text-muted">Question {step} of {STEPS - 1}</p>
        <h1 ref={heading} tabIndex={-1} className="mb-6 mt-1 text-3xl outline-none">{titles[step]}</h1>
        {step === 1 && <Choices legend="Your main reason" name="reason" options={REASONS} value={reason} onChange={(value) => update({ reason: value })} />}
        {step === 2 && (
          <>
            <Choices legend="Accent" name="dialect" options={DIALECT_OPTIONS} value={dialect} onChange={(value) => update({ dialect: value })} />
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {(['south', 'north'] as const).map((accent) => (
                <span key={accent} className="flex items-center gap-3 font-semibold">
                  <Speak line={{ id: 'greet-older', text: accent === 'south' ? 'Dạ, em chào chị.' : 'Em chào chị ạ.', dialect: accent }} />
                  {accent === 'south' ? 'Hear Southern' : 'Hear Northern'}
                </span>
              ))}
            </div>
            <p className="mt-4 text-muted">Speakers from both regions understand each other. You can switch at any time.</p>
          </>
        )}
        {step === 3 && (
          <>
            <Choices legend="Starting point" name="level" options={START_OPTIONS} value={startLevel as (typeof START_OPTIONS)[number]['value']} onChange={(value) => update({ startLevel: value })} />
            <p className="mt-4 text-muted">You’ll begin at {startLevel}, {LEVEL_PLANS.find((p) => p.level === startLevel)?.title.toLowerCase()}. No level is locked.</p>
          </>
        )}
        {step === 4 && <Choices legend="Daily goal" name="minutes" options={MINUTE_OPTIONS} value={dailyMinutes} onChange={(value) => update({ dailyMinutes: value })} />}
        <div className="mt-8 flex justify-between gap-3">
          <Button variant="quiet" onClick={() => setStep(step - 1)}>Back</Button>
          <Button onClick={next}>{step === STEPS - 1 ? 'Start learning' : 'Continue'}</Button>
        </div>
      </div>
    </main>
  );
}
