export const WHATSAPP = '917506158631';
export const EMAIL = 'arbaazkhan681@gmail.com';

export const NEEDS = ['A new web app', 'An online store', 'A booking site', 'A schedule or calendar', 'An API', 'A faster site', 'Fixes in my code'] as const;
const WHEN = {
  'As soon as possible': "I'd like to start as soon as possible.",
  'Within a month': "I'd like to start within a month.",
  'Just exploring': "I'm just exploring for now.",
};
export const TIMES = Object.keys(WHEN);

const small = (text: string) => text[0]!.toLowerCase() + text.slice(1);
const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

// The message a visitor sends, put together from what they picked.
export function compose(needs: string[], time?: string) {
  const parts = ['Hi Arbaz, I found your freelance page.'];
  if (needs.length) parts.push(`I need ${list(needs.map(small))}.`);
  if (time) parts.push(WHEN[time as keyof typeof WHEN]);
  parts.push(needs.length ? 'Here is a bit more about it: ' : 'I have a project to talk about: ');
  return parts.join(' ');
}

export const whatsapp = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const email = (text: string) => `mailto:${EMAIL}?subject=${encodeURIComponent('A freelance project')}&body=${encodeURIComponent(text)}`;
