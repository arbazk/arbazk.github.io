import { expect, it } from 'vitest';
import { renderFreelance } from '../entry-server';
import { compose, whatsapp } from './message';

it('writes the message from what a visitor picks', () => {
  expect(compose([])).toBe('Hi Arbaz, I found your freelance page. I have a project to talk about: ');
  expect(compose(['A new web app', 'An online store', 'An API'], 'Within a month')).toBe(
    "Hi Arbaz, I found your freelance page. I need a new web app, an online store and an API. I'd like to start within a month. Here is a bit more about it: ",
  );
  expect(new URL(whatsapp(compose(['Fixes in my code']))).searchParams.get('text')).toContain('I need fixes in my code.');
});

it('has a place on the page for every link inside it', () => {
  const page = document.createElement('div');
  page.innerHTML = renderFreelance();
  const links = page.querySelectorAll('a[href^="#"]');
  expect(links.length).toBeGreaterThan(3);
  for (const link of links) expect(page.querySelector(link.getAttribute('href')!), link.outerHTML).not.toBeNull();
});
