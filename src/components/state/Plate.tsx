import type { CSSProperties } from 'react';
import { STATES } from '@/data/states';
import type { StateCode } from '@/data/types';
import { regionColor } from '@/lib/colors';

/** The atlas's own collectible plate. Real plate colours are in BlurredPlate. */
export function Plate({ code, earned = true }: { code: StateCode; earned?: boolean }) {
  const state = STATES[code];
  return (
    <div
      className={earned ? 'plate' : 'plate is-missing'}
      style={{ '--color': regionColor(state.region) } as CSSProperties}
    >
      <span>{state.name}</span>
      <b>
        {code} {state.admittedYear}
      </b>
      <small>{state.nickname}</small>
    </div>
  );
}
