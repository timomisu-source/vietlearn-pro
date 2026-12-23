/** Lạc as a teacher: warm, a little cheeky, fond of proverbs, and always shows the right way. */
import { useSettings } from '@/app/settings';
import { LacSays, type Mood } from './Mascot';

/** [Vietnamese, what it means or why a Vietnamese speaker says it]. {nha} follows the chosen accent. */
export const LINES = {
  words: [['Ăn cơm chưa? Mình học từ mới {nha}!', '“Eaten yet?” is how we say hello with care. Listen to each word, then say it out loud.']],
  notes: [['Đi một ngày đàng, học một sàng khôn.', 'A day on the road brings a basket of wisdom. Here is today’s handful.']],
  check: [['Thử xem mình nhớ được gì {nha}!', 'Let’s see what stuck. Guessing is allowed, and I’ll explain every miss.']],
  build: [['Ghép câu nào!', 'Put the sentence together. Word order carries the meaning in Vietnamese.']],
  done: [['Giỏi quá! Lạc tự hào về bạn.', 'So good! I’m proud of you.']],
  test: [['Bình tĩnh {nha}, làm từ từ.', 'Stay calm and take your time. A test only shows what to practise next.']],
  right: [['Đúng rồi!', 'That’s right.'], ['Giỏi quá!', 'So good!'], ['Chuẩn luôn!', 'Spot on!'], ['Hay lắm!', 'Very nice!']],
  wrong: [['Chưa đúng, không sao đâu.', 'Not yet, and that’s fine.'], ['Thất bại là mẹ thành công đó!', 'Failure is the mother of success.'], ['Để Lạc chỉ cho {nha}.', 'Let me show you.'], ['Có công mài sắt, có ngày nên kim.', 'Grind the iron long enough and you get a needle.']],
} as const satisfies Record<string, readonly (readonly [string, string])[]>;

export function Teacher({ say, turn = 0, mood = 'hello', children }: { say: keyof typeof LINES; turn?: number; mood?: Mood; children?: React.ReactNode }) {
  const dialect = useSettings((s) => s.dialect);
  const lines = LINES[say];
  const [vi, en] = lines[turn % lines.length] ?? lines[0];
  return (
    <div className="mb-5">
      <LacSays mood={mood} vi={vi.replace('{nha}', dialect === 'south' ? 'nha' : 'nhé')} size="w-16 sm:w-20">{en}</LacSays>
      {children}
    </div>
  );
}
