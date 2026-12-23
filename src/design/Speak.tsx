import { Snail, Volume2 } from 'lucide-react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { hasClip, onVoicesChanged, preload, say, vietnameseVoice, type Line } from '@/services/audio';

export const useDeviceVoice = () => useSyncExternalStore(onVoicesChanged, () => vietnameseVoice() !== null, () => false);

/** Plays a line at normal and slow speed. Says so when this device can't. */
export function Speak({ line, slow = false, tone = 'card' }: { line: Line; slow?: boolean; tone?: 'card' | 'panel' }) {
  const deviceVoice = useDeviceVoice();
  const [playing, setPlaying] = useState<'normal' | 'slow' | null>(null);
  const [failed, setFailed] = useState(false);
  const { id, dialect, speaker } = line;
  useEffect(() => preload([{ id, dialect, speaker }]), [id, dialect, speaker]);

  if (!hasClip(line) && !deviceVoice) return null;
  const play = async (kind: 'normal' | 'slow') => {
    setFailed(false);
    setPlaying(kind);
    const heard = await say({ ...line, slow: kind === 'slow' });
    setPlaying((current) => (current === kind ? null : current));
    setFailed(heard === 'none' && navigator.onLine === false);
  };
  const look = `grid size-12 shrink-0 place-items-center rounded-full border transition active:scale-95 ${
    tone === 'panel' ? 'border-[#e3b65a] text-[#faf4e6] hover:bg-white/10' : 'border-control bg-card text-lacquer hover:border-lacquer'
  }`;
  return (
    <span className="inline-flex items-center gap-2">
      <button type="button" className={`${look} ${playing === 'normal' ? 'sounding' : ''}`} aria-label={`Hear “${line.text}”`} onClick={() => void play('normal')}>
        <Volume2 aria-hidden="true" size={20} />
      </button>
      {slow && (
        <button type="button" className={`${look} ${playing === 'slow' ? 'sounding' : ''}`} aria-label={`Hear “${line.text}” slowly`} onClick={() => void play('slow')}>
          <Snail aria-hidden="true" size={20} />
        </button>
      )}
      <span role="status" className="text-sm">{failed && 'This recording needs a connection the first time.'}</span>
    </span>
  );
}
