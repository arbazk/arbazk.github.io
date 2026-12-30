import { useEffect, useState } from 'react';

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'failed'>('ready');
  useEffect(() => {
    if (state === 'ready') return;
    const timer = setTimeout(() => setState('ready'), 1800);
    return () => clearTimeout(timer);
  }, [state]);
  const copy = () => navigator.clipboard.writeText(text).then(() => setState('copied'), () => setState('failed'));
  return (
    <>
      <button type="button" aria-label={label} onClick={copy}>
        {{ ready: 'Copy', copied: 'Copied', failed: 'Select it to copy' }[state]}
      </button>
      <span className="sr" role="status">{state === 'copied' && `Copied ${text}`}</span>
    </>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact</h2>
      <div className="reach">
        <div>
          <p className="lead">I can start immediately, in the UAE or remotely.</p>
          <p className="freelance-link">Have a project instead of a job? <a className="link" href="/freelance/">See my freelance page</a></p>
        </div>
        <ul>
          <li><a href="mailto:arbaazkhan681@gmail.com">arbaazkhan681@gmail.com</a><CopyButton text="arbaazkhan681@gmail.com" label="Copy email address" /></li>
          <li><a href="tel:+971521597701">+971 52 159 7701</a><CopyButton text="+971521597701" label="Copy phone number" /></li>
          <li><a href="https://www.linkedin.com/in/arbaz-khan-a7b57190">LinkedIn</a></li>
          <li><a href="https://github.com/arbazk">GitHub</a></li>
        </ul>
      </div>
    </section>
  );
}
