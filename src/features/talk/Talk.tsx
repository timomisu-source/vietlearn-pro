import { Planned } from '@/design/Planned';

export const Talk = () => (
  <Planned
    title="Talk"
    intro="Practise real conversations before you need them. Tap any word for its meaning, and take as long as you like."
    items={[
      { name: 'At the café', detail: 'Greet the owner and order your first coffee.', tag: 'A0' },
      { name: 'Bến Thành Market', detail: 'Bargain for a shirt and keep it friendly.', tag: 'A2' },
      { name: 'Street food in Hà Nội', detail: 'Compare dishes and say what you’d eat again.', tag: 'B1' },
      { name: 'The long view', detail: 'Debate history or economics, politely.', tag: 'C1' },
    ]}
  />
);
