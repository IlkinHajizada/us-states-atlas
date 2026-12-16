import { useCallback, useEffect, useRef, useState } from 'react';
import { STATES } from '@/data/atlas';
import type { MapCode, StateCode } from '@/data/types';
import type { Content } from '@/i18n/types';
import { ACCENT, LAND, WRONG } from '@/lib/colors';
import { fitStates, GEO, HOME, shapeRef, sizeOf, type ViewBox } from '@/lib/geo';
import { localName, textOf } from '@/lib/names';
import { recordAnswer } from '@/lib/progress';
import { scoreGuess, type Question } from '@/lib/quiz';
import { cluesOf } from '@/lib/street';
import { UsMap } from '../map/UsMap';
import { Plate } from '../state/Plate';
import { ClueText } from '../street/StreetBits';
import type { PhotoMap, Session, Summary } from './types';

interface Outcome {
  correct: boolean;
  lead: string;
  text: string;
  credit?: string;
}

/** What has happened on the current question. */
interface Turn {
  wrong: StateCode[];
  answers: readonly StateCode[];
  picked?: number;
  note?: { lead: string; text: string };
  outcome?: Outcome;
}

const FRESH: Turn = { wrong: [], answers: [] };
const TRIES = 3;
const AUTO_NEXT_MS = 1500;

interface Props {
  session: Session;
  content: Content;
  photos: PhotoMap;
  onQuit: () => void;
  onFinish: (summary: Summary) => void;
}

export function Play({ session, content, photos, onQuit, onFinish }: Props) {
  const { ui, states: texts } = content;
  const t = ui.games.play;
  const { questions } = session;
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState<Turn>(FRESH);
  const [score, setScore] = useState({ correct: 0, streak: 0, points: 0 });
  const [missed, setMissed] = useState<Question[]>([]);
  const [won, setWon] = useState<StateCode[]>([]);
  const [startedAt] = useState(() => Date.now());
  const nextButton = useRef<HTMLButtonElement>(null);
  const question = questions[index] as Question;
  const { outcome } = turn;

  const next = useCallback(() => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setTurn(FRESH);
      return;
    }
    const seconds = Math.round((Date.now() - startedAt) / 1000);
    onFinish({ correct: score.correct, points: score.points, missed, won, seconds });
  }, [index, missed, onFinish, questions.length, score, startedAt, won]);

  // A right answer moves on by itself, unless there is something worth reading.
  useEffect(() => {
    if (!outcome) return;
    nextButton.current?.focus({ preventScroll: true });
    if (!outcome.correct || question.kind === 'civics' || question.kind === 'street') return;
    const timer = window.setTimeout(next, AUTO_NEXT_MS);
    return () => window.clearTimeout(timer);
  }, [next, outcome, question.kind]);

  const settle = (change: Partial<Turn> & { outcome: Outcome }, points = 0) => {
    const { correct } = change.outcome;
    setTurn((now) => ({ ...now, note: undefined, ...change }) as Turn);
    setScore((s) => ({
      correct: s.correct + +correct,
      streak: correct ? s.streak + 1 : 0,
      points: s.points + points,
    }));
    if (!correct) setMissed((list) => [...list, question]);
    if (question.kind === 'civics' || question.kind === 'street') return;
    const { state, kind } = question;
    if (recordAnswer(state, kind === 'capital' ? 'capital' : 'place', correct))
      setWon((list) => [...list, state]);
  };

  const pickOption = (picked: number) => {
    if (outcome || !('options' in question)) return;
    const right = question.options.find((o) => o.correct)?.label ?? '';
    const correct = question.options[picked]?.correct === true;
    const text = question.kind === 'civics' ? question.note : texts[question.state].hook;
    settle({ picked, outcome: { correct, lead: correct ? t.right : t.wrong(right), text } });
  };

  const pickState = (code: MapCode) => {
    if (outcome || (question.kind !== 'find' && question.kind !== 'street')) return;
    if (code === 'DC') return setTurn({ ...turn, note: { lead: ui.map.dcNotState, text: '' } });
    if (question.kind === 'street') return guessStreet(code, question);
    const { state } = question;
    const { hook } = texts[state];
    if (code === state) {
      const first = turn.wrong.length === 0;
      return settle({
        answers: [state],
        outcome: { correct: first, lead: first ? t.rightFirst : t.rightLater, text: hook },
      });
    }
    if (turn.wrong.includes(code)) return;
    const wrong = [...turn.wrong, code];
    if (wrong.length < TRIES) {
      const note = { lead: t.wrongState(STATES[code].name), text: t.triesLeft(TRIES - wrong.length) };
      return setTurn({ ...turn, wrong, note });
    }
    settle({
      wrong,
      answers: [state],
      outcome: { correct: false, lead: t.hereItIs(STATES[state].name), text: hook },
    });
  };

  const guessStreet = (code: StateCode, q: Extract<Question, { kind: 'street' }>) => {
    const s = ui.games.street;
    const { answers, distance, points } = scoreGuess(code, q);
    const correct = distance === 0;
    const verdict = points ? s.close(points) : Number.isFinite(distance) ? s.far(distance) : s.noLand;
    const lead = correct ? s.exact : `${s.answer(answers.map((a) => STATES[a].name))} ${verdict}`;
    const photo = q.cue === 'photo' ? photos[q.state] : undefined;
    let text: string;
    if (q.cue === 'clue') text = textOf(content.street.clues, q.clue).detail;
    else {
      const more = cluesOf(q.state)
        .filter(({ strength }) => strength !== 'sometimes')
        .slice(0, 2)
        .map(({ clue }) => textOf(content.street.clues, clue.id).title);
      text = `${s.marker(texts[q.state].marker)}${more.length ? ` ${s.more(more)}` : ''}`;
    }
    settle(
      {
        wrong: correct ? [] : [code],
        answers,
        outcome: {
          correct,
          lead,
          text: photo ? `${photo.caption}. ${text}` : text,
          ...(photo ? { credit: photo.credit } : {}),
        },
      },
      points,
    );
  };

  // Keys 1–4 choose an answer.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || !('options' in question)) return;
      const picked = +event.key - 1;
      if (question.options[picked]) {
        event.preventDefault();
        pickOption(picked);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const asked = question.kind === 'name' || question.kind === 'capital' ? question.state : undefined;
  const answers: readonly StateCode[] = asked ? [asked] : turn.answers;
  const fill = (code: MapCode) => {
    if (code === 'DC') return LAND;
    if (answers.includes(code)) return ACCENT;
    return turn.wrong.includes(code) ? WRONG : LAND;
  };
  const labels = new Set<MapCode>(asked ? (outcome ? [asked] : []) : [...turn.wrong, ...turn.answers]);
  const failedFind = question.kind === 'find' && turn.wrong.length === TRIES;

  return (
    <>
      <div className="bar">
        <button type="button" className="chip" onClick={onQuit}>
          {t.quit}
        </button>
        <p className="stats">
          <span>{t.progress(index + 1, questions.length)}</span>
          <span>{question.kind === 'street' ? t.points(score.points) : t.correct(score.correct)}</span>
          {question.kind !== 'street' && score.streak > 1 && <span>{t.streak(score.streak)}</span>}
        </p>
      </div>
      <div className="progress">
        <i style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      <div className={`play is-${question.kind}`}>
        <div className="ask" aria-live="polite">
          <Prompt question={question} content={content} photos={photos} />
          {turn.note && (
            <p className="feedback">
              <b>{turn.note.lead}</b> {turn.note.text}
            </p>
          )}
          {outcome && (
            <div className="feedback">
              <p>
                <b>{outcome.lead}</b> {outcome.text}
              </p>
              {outcome.credit && (
                <small>
                  {ui.streetCard.photoBy}: {outcome.credit}
                </small>
              )}
              <button type="button" className="btn" ref={nextButton} onClick={next}>
                {index + 1 < questions.length ? t.next : t.results}
              </button>
            </div>
          )}
        </div>
        {question.kind !== 'civics' && (
          <div className="board">
            {question.kind === 'shape' ? (
              <Silhouette code={question.state} alt={t.shapeAlt} />
            ) : (
              <UsMap
                t={ui.map}
                fill={fill}
                labels={labels}
                selected={asked ?? (outcome ? turn.answers[0] : undefined)}
                blink={failedFind ? question.state : undefined}
                view={viewFor(question, turn, session.view)}
                onPick={pickState}
              />
            )}
          </div>
        )}
        {'options' in question && (
          <div className="options">
            {question.options.map((option, i) => (
              <button
                key={option.label}
                type="button"
                disabled={Boolean(outcome)}
                className={
                  !outcome
                    ? undefined
                    : option.correct
                      ? 'is-right'
                      : i === turn.picked
                        ? 'is-wrong'
                        : undefined
                }
                onClick={() => pickOption(i)}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <WonToast key={won.length} code={won.at(-1)} text={t.won} />
    </>
  );
}

function viewFor(question: Question, turn: Turn, base: ViewBox | undefined): ViewBox {
  if (question.kind === 'name' || question.kind === 'capital') {
    return Math.max(...sizeOf(question.state)) < 70 ? fitStates([question.state], 40, 380) : HOME;
  }
  if (question.kind === 'find') {
    const reveal = turn.wrong.length === TRIES && sizeOf(question.state)[0] < 60;
    return reveal ? fitStates([question.state], 40, 320) : (base ?? HOME);
  }
  if (question.kind === 'street' && turn.outcome && sizeOf(question.state)[0] < 50) {
    return fitStates([question.state, ...turn.wrong], 50, 340);
  }
  return HOME;
}

function Prompt({ question, content, photos }: { question: Question; content: Content; photos: PhotoMap }) {
  const t = content.ui.games.play;
  switch (question.kind) {
    case 'find':
      return (
        <>
          <h2>{STATES[question.state].name}</h2>
          <p>{t.findHint(localName(question.state, content.states))}</p>
        </>
      );
    case 'name':
      return (
        <>
          <h2>{t.nameQuestion}</h2>
          <p>{t.nameHint}</p>
        </>
      );
    case 'capital':
      return (
        <>
          <h2>{t.capitalQuestion(STATES[question.state].name)}</h2>
          <p>{localName(question.state, content.states)}</p>
        </>
      );
    case 'shape':
      return (
        <>
          <h2>{t.shapeQuestion}</h2>
          <p>{t.shapeHint}</p>
        </>
      );
    case 'civics':
      return <h2>{question.text}</h2>;
    case 'street': {
      const s = content.ui.games.street;
      return (
        <>
          <div className={`cue is-${question.cue}`}>
            {question.cue === 'photo' && <img src={photos[question.state]?.src} alt={s.photoAlt} />}
            {question.cue === 'marker' && <img src={`/shields/${question.state}.webp`} alt={s.markerAlt} />}
            {question.cue === 'clue' && <ClueText id={question.clue} content={content} />}
          </div>
          <h2>{s.question[question.cue]}</h2>
          <p>{s.hint}</p>
        </>
      );
    }
  }
}

function Silhouette({ code, alt }: { code: StateCode; alt: string }) {
  const [left, top] = GEO[code].box;
  const [w, h] = sizeOf(code);
  const pad = Math.max(w, h) * 0.06;
  return (
    <svg
      className="silhouette"
      viewBox={`${left - pad} ${top - pad} ${w + 2 * pad} ${h + 2 * pad}`}
      role="img"
      aria-label={alt}
    >
      <use href={shapeRef(code)} fill="#fff" />
    </svg>
  );
}

function WonToast({ code, text }: { code: StateCode | undefined; text: string }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2600);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="toast" role="status">
      {code && visible && (
        <>
          <Plate code={code} />
          <p>{text}</p>
        </>
      )}
    </div>
  );
}
