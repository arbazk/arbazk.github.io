// The page is finished HTML. This only keeps the message in step with the visitor's picks.
import '../style.css';
import './freelance.css';
import { compose, email, whatsapp } from './message';

const form = document.querySelector<HTMLFormElement>('#picks');
if (form) {
  const update = () => {
    const picked = new FormData(form);
    const text = compose(picked.getAll('need').map(String), picked.get('time')?.toString());
    document.querySelector('#message')!.textContent = text.trim();
    document.querySelector<HTMLAnchorElement>('#send-whatsapp')!.href = whatsapp(text);
    document.querySelector<HTMLAnchorElement>('#send-email')!.href = email(text);
  };
  form.addEventListener('change', update);
  // Browsers can restore the picks when someone comes back to the page.
  update();
}
