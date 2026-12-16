import { useState } from 'react';
import { useContent } from '@/i18n/client';
import type { Edition } from '@/i18n/types';
import type { UsContent } from './types';

const UNITS = [
  {
    from: 'fahrenheit',
    to: 'celsius',
    start: 72,
    there: (v: number) => ((v - 32) * 5) / 9,
    back: (v: number) => (v * 9) / 5 + 32,
  },
  {
    from: 'mile',
    to: 'km',
    start: 60,
    there: (v: number) => v * 1.609344,
    back: (v: number) => v / 1.609344,
  },
  {
    from: 'pound',
    to: 'kg',
    start: 150,
    there: (v: number) => v * 0.45359237,
    back: (v: number) => v / 0.45359237,
  },
  {
    from: 'gallon',
    to: 'litre',
    start: 10,
    there: (v: number) => v * 3.785412,
    back: (v: number) => v / 3.785412,
  },
] as const;

const round = (value: number) => String(Math.round(value * 10) / 10);

export default function UnitConverter({ edition }: { edition: Edition }) {
  const t = (useContent(edition) as UsContent).ui.own.units;
  return (
    <div className="converter">
      {UNITS.map((unit) => (
        <Row key={unit.from} unit={unit} from={t[unit.from]} to={t[unit.to]} />
      ))}
    </div>
  );
}

function Row({ unit, from, to }: { unit: (typeof UNITS)[number]; from: string; to: string }) {
  const [a, setA] = useState(String(unit.start));
  const [b, setB] = useState(round(unit.there(unit.start)));
  return (
    <div>
      <label>
        {from}
        <input
          type="number"
          inputMode="decimal"
          value={a}
          onChange={(e) => {
            setA(e.target.value);
            setB(e.target.value === '' ? '' : round(unit.there(+e.target.value)));
          }}
        />
      </label>
      <span>=</span>
      <label>
        {to}
        <input
          type="number"
          inputMode="decimal"
          value={b}
          onChange={(e) => {
            setB(e.target.value);
            setA(e.target.value === '' ? '' : round(unit.back(+e.target.value)));
          }}
        />
      </label>
    </div>
  );
}
