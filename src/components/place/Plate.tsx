import type { CSSProperties } from 'react';
import type { PlaceCode } from '@/atlases/types';
import type { Content } from '@/i18n/types';
import { regionColor } from '@/lib/colors';
import { nameOf } from '@/lib/names';

interface Props {
  content: Content;
  code: PlaceCode;
  earned?: boolean;
}

/** The atlas's own collectible plate. Real plate colours are in the atlas's RoadPlate. */
export function Plate({ content, code, earned = true }: Props) {
  const { atlas } = content;
  const { number, note } = atlas.plate(code);
  const name = nameOf(content, code);
  return (
    <div
      className={earned ? 'plate' : 'plate is-missing'}
      style={{ '--color': regionColor(atlas.places[code].region) } as CSSProperties}
    >
      <span className={name.length > 16 ? 'is-long' : undefined}>{name}</span>
      <b className={number.length > 7 ? 'is-long' : undefined}>{number}</b>
      <small>{note}</small>
    </div>
  );
}
