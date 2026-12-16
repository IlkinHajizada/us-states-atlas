import { useEffect, useState } from 'react';
import type { MapCode, PlaceCode } from '@/atlases/types';
import { useContent } from '@/i18n/client';
import type { Edition } from '@/i18n/types';
import { ACCENT, LAND, WRONG } from '@/lib/colors';
import { isPlace, nameOf } from '@/lib/names';
import { saveBest } from '@/lib/progress';
import { matchPlaceName } from '@/lib/search';
import { InteractiveMap } from '../map/InteractiveMap';

const LIMIT_SECONDS = 600;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Type as many names as you remember. The clock starts with the first letter. */
export default function SprintGame({ edition }: { edition: Edition }) {
  const content = useContent(edition);
  const { atlas, ui, places: texts } = content;
  const t = ui.games.sprint;
  const [text, setText] = useState('');
  const [found, setFound] = useState<PlaceCode[]>([]);
  const [message, setMessage] = useState('');
  const [running, setRunning] = useState(false);
  const [left, setLeft] = useState(LIMIT_SECONDS);
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (!running || over) return;
    const deadline = Date.now() + LIMIT_SECONDS * 1000;
    const timer = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(seconds);
      if (!seconds) setOver(true);
    }, 250);
    return () => window.clearInterval(timer);
  }, [running, over]);

  useEffect(() => {
    if (over) saveBest(atlas.id, 'sprint', found.length);
  }, [atlas.id, found.length, over]);

  const type = (value: string) => {
    setText(value);
    if (value) setRunning(true);
    const code = matchPlaceName(value, content);
    if (!code) return;
    setText('');
    if (found.includes(code)) return setMessage(t.already(nameOf(content, code)));
    setFound([...found, code]);
    setMessage(t.added(nameOf(content, code), texts[code].capital));
    if (found.length + 1 === atlas.codes.length) setOver(true);
  };
  const restart = () => {
    setText('');
    setFound([]);
    setMessage('');
    setRunning(false);
    setLeft(LIMIT_SECONDS);
    setOver(false);
  };

  const forgotten = atlas.codes.filter((code) => !found.includes(code));
  const fill = (code: MapCode) =>
    !isPlace(content, code) ? LAND : found.includes(code) ? ACCENT : over ? WRONG : LAND;

  return (
    <>
      <p className="stats">{t.timeLeft(clock(left))}</p>
      <div className="progress">
        <i style={{ width: `${(found.length / atlas.codes.length) * 100}%` }} />
      </div>
      <div className="play">
        <div className="ask">
          <h2>
            {found.length} / {atlas.codes.length}
          </h2>
          {over ? (
            <>
              <p className="feedback">
                {forgotten.length ? (
                  <>
                    <b>{t.forgot}:</b> {forgotten.map((code) => nameOf(content, code)).join(', ')}
                  </>
                ) : (
                  <b>{t.perfect}</b>
                )}
              </p>
              <button type="button" className="btn" onClick={restart}>
                {ui.games.result.again}
              </button>
            </>
          ) : (
            <>
              <p>{t.hint}</p>
              <label htmlFor="place-name">{t.input}</label>
              <input
                id="place-name"
                type="text"
                value={text}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                onChange={(e) => type(e.target.value)}
              />
              <p className="feedback" role="status">
                {message}
              </p>
            </>
          )}
        </div>
        <div className="board">
          <InteractiveMap content={content} fill={fill} labels={over ? 'all' : new Set<MapCode>(found)} />
        </div>
        {!over && (
          <div className="options-row">
            <button type="button" className="chip" onClick={() => setOver(true)}>
              {t.giveUp}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
