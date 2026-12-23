/** A text box with the letters and tone marks a phone or laptop keyboard may not have. */
import { useRef } from 'react';

const LETTERS = ['ă', 'â', 'đ', 'ê', 'ô', 'ơ', 'ư'];
const MARKS = [
  { mark: '\u0301', name: 'sắc (rising)', show: '◌́' },
  { mark: '\u0300', name: 'huyền (falling)', show: '◌̀' },
  { mark: '\u0309', name: 'hỏi (dipping)', show: '◌̉' },
  { mark: '\u0303', name: 'ngã (broken)', show: '◌̃' },
  { mark: '\u0323', name: 'nặng (heavy)', show: '◌̣' },
];

export function VietnameseInput({ value, onChange, label, disabled }: { value: string; onChange: (v: string) => void; label: string; disabled?: boolean }) {
  const box = useRef<HTMLInputElement>(null);
  /** Puts a letter at the cursor, or a tone mark on the letter before it. */
  const insert = (text: string) => {
    const at = box.current?.selectionStart ?? value.length;
    const next = (value.slice(0, at) + text + value.slice(at)).normalize('NFC');
    onChange(next);
    const cursor = next.length - value.slice(at).length;
    requestAnimationFrame(() => {
      box.current?.focus();
      box.current?.setSelectionRange(cursor, cursor);
    });
  };
  const key = 'min-h-11 min-w-10 rounded-lg border border-control bg-card px-2 font-display text-lg disabled:opacity-50';
  return (
    <div>
      <label className="block">
        <span className="mb-2 block font-semibold">{label}</span>
        <input
          ref={box}
          lang="vi"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value.slice(0, 80))}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-h-14 w-full rounded-xl border border-control bg-card px-4 font-display text-xl"
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {LETTERS.map((l) => <button key={l} type="button" lang="vi" disabled={disabled} className={key} onClick={() => insert(l)}>{l}</button>)}
        {MARKS.map((m) => <button key={m.name} type="button" disabled={disabled} className={key} aria-label={`Add ${m.name} mark`} onClick={() => insert(m.mark)}>{m.show}</button>)}
      </div>
    </div>
  );
}
