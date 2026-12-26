import { useState, type ReactNode } from 'react';

// On a phone each demo waits behind a button, so the page is quick to read.
// The button is hidden on wider screens (see .try in style.css).
export function Demo({ id, caption, children }: { id: string; caption: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn small quiet try" aria-controls={id} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Hide the demo' : 'Try the demo'}
      </button>
      <figure className="demo" id={id}>
        {children}
        <figcaption>{caption}</figcaption>
      </figure>
    </>
  );
}
