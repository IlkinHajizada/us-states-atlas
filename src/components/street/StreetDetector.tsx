import { useState } from 'react';
import type { ClueGroup, ClueId, MapCode } from '@/atlases/types';
import { useContent } from '@/i18n/client';
import { placePath } from '@/i18n/routes';
import type { Edition } from '@/i18n/types';
import { ACCENT, ACCENT_PALE, LAND_DIM, placeColor } from '@/lib/colors';
import { isPlace, nameOf, textOf } from '@/lib/names';
import { clueById, matchPlaces } from '@/lib/street';
import { InteractiveMap } from '../map/InteractiveMap';
import { ClueText } from './StreetBits';

const SHOWN = 16;

/** Tick what you see on the street; only the places that fit stay lit. */
export default function StreetDetector({ edition }: { edition: Edition }) {
  const content = useContent(edition);
  const { atlas, ui, street } = content;
  const t = ui.street;
  const [group, setGroup] = useState<ClueGroup>(atlas.clueGroups[0] as ClueGroup);
  const [seen, setSeen] = useState<ClueId[]>([]);
  const match = matchPlaces(atlas, seen);
  const lit = new Map<MapCode, boolean>(match.places.map(({ code, typical }) => [code, typical]));

  const toggle = (id: ClueId) => {
    const opposite = atlas.opposites.find((pair) => pair.includes(id))?.find((other) => other !== id);
    setSeen(seen.includes(id) ? seen.filter((s) => s !== id) : [...seen.filter((s) => s !== opposite), id]);
  };

  const fill = (code: MapCode) => {
    if (!seen.length) return placeColor(atlas, code);
    const typical = lit.get(code);
    return typical === undefined ? LAND_DIM : typical ? ACCENT : ACCENT_PALE;
  };

  return (
    <div className="split is-even">
      <div>
        <InteractiveMap
          content={content}
          fill={fill}
          names
          onPick={(code) => {
            if (isPlace(content, code)) location.assign(placePath(edition, atlas.places[code]));
          }}
        />
        <div className="matches" aria-live="polite">
          {!seen.length ? (
            <p>{t.empty}</p>
          ) : (
            <>
              <p>
                <b>{match.complete ? t.matches(match.places.length) : t.noMatch}</b>
                {match.complete ? '. ' : t.closest(match.hits, seen.length)}
                {match.complete && match.places.some((s) => !s.typical) && t.pale}
              </p>
              <div className="row">
                {match.places.slice(0, SHOWN).map(({ code }) => (
                  <a key={code} className="chip" href={placePath(edition, atlas.places[code])}>
                    {nameOf(content, code)}
                  </a>
                ))}
                {match.places.length > SHOWN && <span>{t.more(match.places.length - SHOWN)}</span>}
              </div>
            </>
          )}
        </div>
      </div>
      <div>
        {seen.length > 0 && (
          <div className="row seen">
            {seen.map((id) => (
              <button
                key={id}
                type="button"
                className="chip is-on"
                aria-label={t.remove(textOf(street.clues, id).title)}
                onClick={() => toggle(id)}
              >
                {textOf(street.clues, id).title} ×
              </button>
            ))}
            <button type="button" className="chip" onClick={() => setSeen([])}>
              {t.clear}
            </button>
          </div>
        )}
        <div className="row" role="group" aria-label={t.groupsLabel}>
          {atlas.clueGroups.map((id) => {
            const chosen = seen.filter((s) => clueById(atlas, s).group === id).length;
            return (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={id === group}
                onClick={() => setGroup(id)}
              >
                {t.groups[id]}
                {chosen > 0 && ` (${chosen})`}
              </button>
            );
          })}
        </div>
        <ul className="clue-picker" key={group}>
          {atlas.clues
            .filter((clue) => clue.group === group)
            .map(({ id }) => (
              <li key={id}>
                <button type="button" aria-pressed={seen.includes(id)} onClick={() => toggle(id)}>
                  <ClueText id={id} content={content} />
                </button>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
