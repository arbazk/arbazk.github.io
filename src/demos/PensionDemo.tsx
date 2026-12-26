import { useEffect, useRef, useState } from 'react';
import { Range } from '../components/Range';
import { prefersReducedMotion, vars } from '../lib/dom';
import { projected, WORTH_TODAY } from '../lib/pension';

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
const AGES = [55, 60, 65];
const MOST = projected(100, 65);

function Mix({ shares }: { shares: number }) {
  return (
    <>
      <div className="mix" aria-hidden="true"><i style={vars({ '--v': shares })} /><i style={vars({ '--v': 100 - shares })} /></div>
      <p className="mix-l"><span>Shares <b>{shares}%</b></span><span>Bonds <b>{100 - shares}%</b></span></p>
    </>
  );
}

// A switch on the customer's phone travels along the wire as a packet, and the
// adviser's screen changes when it arrives.
export function PensionDemo() {
  const [customer, setCustomer] = useState(60);
  const [adviser, setAdviser] = useState(60);
  const [packets, setPackets] = useState<{ id: number; shares: number }[]>([]);
  const [arrivals, setArrivals] = useState(0);
  const sent = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function arrive(shares: number) {
    setAdviser(shares);
    setArrivals((n) => n + 1);
  }
  function move(shares: number) {
    setCustomer(shares);
    // Wait for the slider to rest for a moment, then send one update.
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (prefersReducedMotion()) arrive(shares);
      else setPackets((list) => [...list, { id: ++sent.current, shares }]);
    }, 120);
  }

  return (
    <div className="sync">
      <div className="screen phone">
        <p className="screen-t">My pension</p>
        <p className="worth">{pounds.format(WORTH_TODAY)}<span>worth today</span></p>
        <Mix shares={customer} />
        <label>Switch funds<Range min={0} max={100} step={5} value={customer} onChange={move} /></label>
      </div>
      <svg className="wire" viewBox="0 0 120 160" aria-hidden="true">
        <path d="M0 80H120" />
        {packets.map((packet) => (
          <rect
            key={packet.id}
            y="74"
            width="14"
            height="12"
            rx="2"
            onAnimationEnd={() => {
              arrive(packet.shares);
              setPackets((list) => list.filter((p) => p !== packet));
            }}
          />
        ))}
      </svg>
      <div className="screen laptop">
        {arrivals > 0 && <span key={arrivals} className="hit" />}
        <p className="screen-t">Adviser: client policy</p>
        <Mix shares={adviser} />
        <p className="could">Could be worth</p>
        <ul className="ages">
          {AGES.map((age) => {
            const worth = projected(adviser, age);
            return (
              <li key={age}>
                <i style={vars({ '--h': ((worth / MOST) * 100).toFixed(1) })} />
                <b>{pounds.format(Math.round(worth / 100) * 100)}</b>
                <span>at {age}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
