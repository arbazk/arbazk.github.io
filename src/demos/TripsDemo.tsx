import { useLayoutEffect, useRef, useState } from 'react';
import { Tabs } from '../components/Tabs';
import { prefersReducedMotion } from '../lib/dom';
import { Scene, type SceneKind } from './Scene';

interface Trip { name: string; kind: SceneKind; nights: number; price: number }
const trip = (name: string, kind: SceneKind, nights: number, price: number): Trip => ({ name, kind, nights, price });

const TRIPS = [
  trip('Reef weekend', 'sea', 2, 640), trip('Dune camp', 'desert', 1, 420), trip('Old town walks', 'city', 3, 710), trip('High pass trek', 'peak', 5, 980),
  trip('Lagoon week', 'sea', 7, 1490), trip('Night markets', 'city', 2, 390), trip('Canyon ride', 'desert', 2, 560), trip('Lakes and huts', 'peak', 4, 830),
];
const KINDS = { all: 'All', sea: 'Sea', desert: 'Desert', city: 'City', peak: 'Mountain' };
const ORDERS = {
  cheap: { label: 'Lowest price', compare: (a: Trip, b: Trip) => a.price - b.price },
  dear: { label: 'Highest price', compare: (a: Trip, b: Trip) => b.price - a.price },
  short: { label: 'Shortest', compare: (a: Trip, b: Trip) => a.nights - b.nights },
  name: { label: 'Name', compare: (a: Trip, b: Trip) => a.name.localeCompare(b.name) },
};

// Animates each card from its old place to its new one after the list changes.
function useMovingCards(order: string) {
  const list = useRef<HTMLUListElement>(null);
  const places = useRef<Map<string, DOMRect>>(null);
  useLayoutEffect(() => {
    const cards = [...list.current!.children] as HTMLElement[];
    for (const card of cards) for (const old of card.getAnimations()) old.cancel();
    const before = places.current;
    const origin = list.current!.getBoundingClientRect();
    const now = new Map(cards.map((card) => {
      const box = card.getBoundingClientRect();
      return [card.dataset.name!, new DOMRect(box.x - origin.x, box.y - origin.y)] as const;
    }));
    places.current = now;
    if (!before || prefersReducedMotion()) return;
    cards.forEach((card, i) => {
      const was = before.get(card.dataset.name!);
      const is = now.get(card.dataset.name!)!;
      card.animate(
        was
          ? [{ transform: `translate(${was.x - is.x}px, ${was.y - is.y}px)` }, { transform: 'none' }]
          : [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 520, delay: i * 18, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' },
      );
    });
  }, [order]);
  return list;
}

export function TripsDemo() {
  const [kind, setKind] = useState<keyof typeof KINDS>('all');
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState<keyof typeof ORDERS>('cheap');

  const shown = TRIPS
    .filter((t) => (kind === 'all' || t.kind === kind) && t.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort(ORDERS[order].compare);
  const list = useMovingCards(shown.map((t) => t.name).join());

  return (
    <>
      <div className="trip-tools">
        <Tabs label="Kind of trip" options={KINDS} value={kind} onChange={setKind} />
        <input type="search" placeholder="Search trips" aria-label="Search trips" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Sort trips" value={order} onChange={(e) => setOrder(e.target.value as keyof typeof ORDERS)}>
          {Object.entries(ORDERS).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </div>
      <ul className="trips" ref={list}>
        {shown.map((t) => (
          <li key={t.name} data-name={t.name}>
            <Scene kind={t.kind} shift={TRIPS.indexOf(t)} />
            <div><b>{t.name}</b><span>{t.nights} {t.nights === 1 ? 'night' : 'nights'}</span><span>AED {t.price.toLocaleString('en')}</span></div>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="none">No trips match. Clear the search or pick All.</p>}
      <p className="sr" role="status">{`${shown.length} ${shown.length === 1 ? 'trip' : 'trips'} shown`}</p>
    </>
  );
}
