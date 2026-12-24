import { useRef, useState } from 'react';
import { useProgress } from '@/app/progress';
import { useSettings } from '@/app/settings';
import { Button, Choices, DIALECT_OPTIONS, MINUTE_OPTIONS, PageHeader } from '@/design/ui';
import { MAX_BACKUP_BYTES, parseBackup, toBackup } from '@/services/backup';
import type { ProgressData } from '@/services/repository';

const THEME_OPTIONS = [
  { value: 'system', label: 'Match device' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
] as const;

const MOTION_OPTIONS = [
  { value: 'full', label: 'Moving', detail: 'Swaying lanterns, a river at night' },
  { value: 'calm', label: 'Still', detail: 'No background movement' },
] as const;

type Pending = { kind: 'import'; data: ProgressData } | { kind: 'reset' } | null;

const SOUND_OPTIONS = [
  { value: 'on', label: 'On', detail: 'Taps, right and wrong answers' },
  { value: 'off', label: 'Off', detail: 'Only spoken Vietnamese' },
] as const;

export function SettingsPage() {
  const { dialect, theme, motion, dailyMinutes, sounds, update } = useSettings();
  const progress = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState<Pending>(null);

  const save = () => {
    const { activities, cards, legacyWords } = progress;
    const now = new Date();
    const blob = new Blob([JSON.stringify(toBackup({ activities, cards, legacyWords }, now))], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vietlearn-progress-${now.toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    setMessage('Progress file saved.');
  };

  const choose = async (chosen: File | undefined) => {
    if (file.current) file.current.value = '';
    if (!chosen) return;
    setPending(null);
    const data = chosen.size <= MAX_BACKUP_BYTES ? parseBackup(await chosen.text()) : null;
    if (!data) return setMessage('That isn’t a VietLearn Pro progress file. Nothing was changed.');
    setMessage('');
    setPending({ kind: 'import', data });
  };

  const confirm = async () => {
    if (!pending) return;
    const data = pending.kind === 'import' ? pending.data : { activities: [], cards: [], legacyWords: [] };
    try {
      await progress.replaceAll(data);
      setMessage(pending.kind === 'import' ? 'Progress restored.' : 'Progress erased.');
    } catch {
      setMessage('This browser couldn’t save the change. Your progress is as it was.');
    }
    setPending(null);
  };

  return (
    <div className="max-w-2xl">
      <title>Settings · VietLearn Pro</title>
      <PageHeader title="Settings" />
      <div className="space-y-10">
        <Choices legend="Accent" name="dialect" options={DIALECT_OPTIONS} value={dialect} onChange={(value) => update({ dialect: value })} />
        <Choices legend="Daily goal" name="minutes" columns options={MINUTE_OPTIONS} value={dailyMinutes} onChange={(value) => update({ dailyMinutes: value })} />
        <Choices legend="Appearance" name="theme" columns options={THEME_OPTIONS} value={theme} onChange={(value) => update({ theme: value })} />
        <Choices legend="Background movement" name="motion" columns options={MOTION_OPTIONS} value={motion} onChange={(value) => update({ motion: value })} />
        <Choices legend="Sound effects" name="sounds" columns options={SOUND_OPTIONS} value={sounds ? 'on' : 'off'} onChange={(value) => update({ sounds: value === 'on' })} />
        <section className="border-t border-line pt-8">
          <h2 className="text-2xl">Your progress file</h2>
          <p className="mt-2 text-muted">Progress is stored in this browser only. Save a file to keep a copy or to move to another device.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="quiet" onClick={save}>Save a copy</Button>
            <Button variant="quiet" onClick={() => file.current?.click()}>Restore from file</Button>
            <Button variant="quiet" onClick={() => { setMessage(''); setPending({ kind: 'reset' }); }}>Erase progress</Button>
          </div>
          <input ref={file} type="file" accept="application/json,.json" className="hidden" aria-label="Progress file" onChange={(e) => void choose(e.target.files?.[0])} />
          {pending && (
            <div role="alert" className="mt-5 rounded-xl border-l-4 border-lacquer bg-card p-4">
              <p className="font-semibold">
                {pending.kind === 'import' ? 'Replace the progress in this browser with the file?' : 'Erase all progress in this browser?'}
              </p>
              <p className="text-muted">You can’t undo this. Save a copy first if you might want it back.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button onClick={() => void confirm()}>{pending.kind === 'import' ? 'Replace progress' : 'Erase progress'}</Button>
                <Button variant="quiet" onClick={() => setPending(null)}>Cancel</Button>
              </div>
            </div>
          )}
          <p role="status" className="mt-4 min-h-7 font-semibold">{message}</p>
        </section>
        <section className="border-t border-line pt-8">
          <h2 className="text-2xl">About the voices</h2>
          <p className="mt-2 text-muted">
            The recordings are computer voices made with the open-source{' '}
            <a className="text-jade underline underline-offset-4" href="https://github.com/pnnbao97/VieNeu-TTS" target="_blank" rel="noreferrer">VieNeu-TTS</a>{' '}
            (Apache 2.0). Some Northern lines use the{' '}
            <a className="text-jade underline underline-offset-4" href="https://huggingface.co/rhasspy/piper-voices/tree/main/vi/vi_VN/vais1000" target="_blank" rel="noreferrer">Piper VAIS-1000 voice</a>{' '}
            (trained on the VAIS-1000 corpus, CC BY 4.0). The pitch of each single word was measured, and speech recognition checked each phrase. No native speaker has reviewed them yet.
          </p>
        </section>
      </div>
    </div>
  );
}
