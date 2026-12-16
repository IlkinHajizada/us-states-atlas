import { useState } from 'react';
import type { Locale } from '@/config/locales';
import { CLUES, DC, STATES } from '@/data/atlas';
import { CLUE_GROUPS, type ClueGroup, type ClueId, type MapCode } from '@/data/types';
import { useContent } from '@/i18n/client';
import { statePath } from '@/i18n/routes';
import { ACCENT, ACCENT_PALE, LAND_DIM, stateColor } from '@/lib/colors';
import { textOf } from '@/lib/names';
import { clueById, matchStates } from '@/lib/street';
import { UsMap } from '../map/UsMap';
import { ClueText } from './StreetBits';

const SHOWN = 16;
/** A car either has a front plate or it does not. */
const OPPOSITE: Partial<Record<ClueId, ClueId>> = { front: 'nofront', nofront: 'front' };

/** Tick what you see on the street; only the states that fit stay lit. */
export default function StreetDetector({ locale }: { locale: Locale }) {
  const content = useContent(locale);
  const { ui, street } = content;
  const t = ui.street;
  const [group, setGroup] = useState<ClueGroup>('signs');
  const [seen, setSeen] = useState<ClueId[]>([]);
  const match = matchStates(seen);
  const lit = new Map<MapCode, boolean>(match.states.map(({ code, typical }) => [code, typical]));

  const toggle = (id: ClueId) =>
    setSeen(
      seen.includes(id) ? seen.filter((s) => s !== id) : [...seen.filter((s) => s !== OPPOSITE[id]), id],
    );

  const fill = (code: MapCode) => {
    if (!seen.length) return stateColor(code);
    const typical = lit.get(code);
    return typical === undefined ? LAND_DIM : typical ? ACCENT : ACCENT_PALE;
  };

  return (
    <div className="split is-even">
      <div>
        <UsMap
          t={ui.map}
          fill={fill}
          tooltip={(code) => (code === 'DC' ? DC.name : STATES[code].name)}
          onPick={(code) => code !== 'DC' && location.assign(statePath(locale, code))}
        />
        <div className="matches" aria-live="polite">
          {!seen.length ? (
            <p>{t.empty}</p>
          ) : (
            <>
              <p>
                <b>{match.complete ? t.matches(match.states.length) : t.noMatch}</b>
                {match.complete ? '. ' : t.closest(match.hits, seen.length)}
                {match.complete && match.states.some((s) => !s.typical) && t.pale}
              </p>
              <div className="row">
                {match.states.slice(0, SHOWN).map(({ code }) => (
                  <a key={code} className="chip" href={statePath(locale, code)}>
                    {STATES[code].name}
                  </a>
                ))}
                {match.states.length > SHOWN && <span>{t.more(match.states.length - SHOWN)}</span>}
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
          {CLUE_GROUPS.map((id) => {
            const chosen = seen.filter((s) => clueById(s).group === id).length;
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
          {CLUES.filter((clue) => clue.group === group).map(({ id }) => (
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
