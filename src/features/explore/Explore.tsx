import { Planned } from '@/design/Planned';

export const Explore = () => (
  <Planned
    title="Explore Vietnam"
    intro="The food, history and habits behind the words. Every history story will show its sources."
    items={[
      { name: 'At the table', detail: 'Phở, bánh mì, bún chả, coffee, and how to eat with others.', tag: 'Food' },
      { name: 'The Nguyễn dynasty', detail: 'Huế, Gia Long to Bảo Đại, and life at court.', tag: 'History' },
      { name: 'The war', detail: 'How it began, what happened, and how each side remembers it.', tag: 'History' },
      { name: 'Tết and everyday life', detail: 'Festivals, áo dài, proverbs and good manners.', tag: 'Life' },
    ]}
  />
);
