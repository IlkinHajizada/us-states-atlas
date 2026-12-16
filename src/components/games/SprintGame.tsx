import { useEffect, useState } from 'react';
import type { Locale } from '@/config/locales';
import { CODES, STATES } from '@/data/atlas';
import type { MapCode, StateCode } from '@/data/types';
import { useContent } from '@/i18n/client';
import { ACCENT, LAND, WRONG } from '@/lib/colors';
import { saveBest } from '@/lib/progress';
import { matchStateName } from '@/lib/search';
import { UsMap } from '../map/UsMap';

const LIMIT_SECONDS = 600;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Type as many states as you remember. The clock starts with the first letter. */
export default function SprintGame({ locale }: { locale: Locale }) {
  const { ui, states: texts } = useContent(locale);
  const t = ui.games.sprint;
  const [text, setText] = useState('');
  const [found, setFound] = useState<StateCode[]>([]);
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
    if (over) saveBest('sprint', found.length);
  }, [found.length, over]);

  const type = (value: string) => {
    setText(value);
    if (value) setRunning(true);
    const code = matchStateName(value, texts);
    if (!code) return;
    setText('');
    if (found.includes(code)) return setMessage(t.already(STATES[code].name));
    setFound([...found, code]);
    setMessage(t.added(STATES[code].name, STATES[code].capital));
    if (found.length + 1 === CODES.length) setOver(true);
  };
  const restart = () => {
    setText('');
    setFound([]);
    setMessage('');
    setRunning(false);
    setLeft(LIMIT_SECONDS);
    setOver(false);
  };

  const forgotten = CODES.filter((code) => !found.includes(code));
  const fill = (code: MapCode) =>
    code === 'DC' ? LAND : found.includes(code) ? ACCENT : over ? WRONG : LAND;

  return (
    <>
      <p className="stats">{t.timeLeft(clock(left))}</p>
      <div className="progress">
        <i style={{ width: `${found.length * 2}%` }} />
      </div>
      <div className="play">
        <div className="ask">
          <h2>{found.length} / 50</h2>
          {over ? (
            <>
              <p className="feedback">
                {forgotten.length ? (
                  <>
                    <b>{t.forgot}:</b> {forgotten.map((code) => STATES[code].name).join(', ')}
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
              <label htmlFor="state-name">{t.input}</label>
              <input
                id="state-name"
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
          <UsMap t={ui.map} fill={fill} labels={over ? 'all' : new Set<MapCode>(found)} />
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
