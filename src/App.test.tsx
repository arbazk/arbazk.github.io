import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from './App';
import { render as renderPage } from './entry-server';
import { StrictMode } from 'react';

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  Element.prototype.getAnimations = () => [];
});
afterEach(cleanup);

it('takes over the built page without changing it', async () => {
  const errors = vi.spyOn(console, 'error');
  const root = document.createElement('div');
  root.innerHTML = renderPage();
  const html = root.innerHTML;
  const app = await act(async () => hydrateRoot(root, <StrictMode><App /></StrictMode>, { onRecoverableError: (error) => { throw error; } }));
  expect(root.innerHTML).toBe(html);
  expect(errors).not.toHaveBeenCalled();
  act(() => app.unmount());
});

it('has a place on the page for every link inside it', () => {
  const { container } = render(<App />);
  for (const link of container.querySelectorAll('a[href^="#"]')) {
    expect(container.querySelector(link.getAttribute('href')!), link.outerHTML).not.toBeNull();
  }
});

it('shows which jobs used a skill', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'GraphQL' }));
  expect(screen.getByText('GraphQL: Wipro')).toBeTruthy();
});

it('updates the loan, fixes the schedule and searches the trips', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/^Months/), { target: { value: 12 } });
  expect(screen.getByText('₹26,936')).toBeTruthy();

  expect(screen.getByText('3 clashes to sort out')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Fix the clashes' }));
  expect(screen.getByText('No clashes. Every aircraft makes it.')).toBeTruthy();

  fireEvent.keyDown(screen.getByRole('button', { name: /^Flight 101/ }), { key: 'ArrowDown' });
  expect(screen.getByRole('button', { name: /^Flight 101, aircraft 2/ })).toBeTruthy();

  fireEvent.change(screen.getByLabelText('Search trips'), { target: { value: 'camp' } });
  expect(screen.getByText('1 trip shown')).toBeTruthy();
});

it('looks up equipment in the building', () => {
  render(<App />);
  const demo = within(document.getElementById('demo-albilad')!);
  fireEvent.click(demo.getByRole('button', { name: 'Equipment' }));
  const pump = demo.getByRole('button', { name: /Water pump 1/ });
  fireEvent.click(pump);
  expect(pump.getAttribute('aria-pressed')).toBe('true');
});
