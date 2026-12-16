import { useEffect } from 'react';
import type { Locale } from '@/config/locales';
import { STATES } from '@/data/atlas';
import type { Content } from '@/i18n/types';
import { pagePath } from '@/i18n/routes';
import { textOf } from '@/lib/names';
import { completeStop, saveBest } from '@/lib/progress';
import { PASS_PERCENT, type Question, type QuizId } from '@/lib/quiz';
import { Plate } from '../state/Plate';
import type { Session, Summary } from './types';

interface Props {
  quiz: QuizId;
  session: Session;
  summary: Summary;
  content: Content;
  locale: Locale;
  onAgain: () => void;
  onRedo: () => void;
}

export function Result({ quiz, session, summary, content, locale, onAgain, onRedo }: Props) {
  const t = content.ui.games.result;
  const total = session.questions.length;
  const { correct, points, missed, won, seconds } = summary;
  const street = quiz === 'street';
  const percent = Math.round(street ? points / total : (correct / total) * 100);
  const passed = percent >= PASS_PERCENT;
  const { stop, ranked } = session;

  useEffect(() => {
    if (stop && passed) completeStop(stop);
    if (ranked) saveBest(quiz, percent);
  }, [passed, percent, quiz, ranked, stop]);

  const heading =
    stop && passed
      ? t.stopDone(textOf(content.about.stops, stop).name)
      : percent === 100
        ? t.perfect
        : passed
          ? t.good
          : stop
            ? t.stopFailed
            : t.retry;

  const describe = (question: Question) => {
    if (question.kind === 'civics') {
      return `${question.text} ${question.options.find((o) => o.correct)?.label ?? ''}`;
    }
    const { name, capital } = STATES[question.state];
    return question.kind === 'capital' ? t.missedCapital(name, capital) : name;
  };

  return (
    <div className="result">
      <div>
        <p className="score">{street ? `${points} / ${total * 100}` : `${correct} / ${total}`}</p>
        <h2>{heading}</h2>
        <p>{t.time(Math.floor(seconds / 60), seconds % 60)}</p>
      </div>
      {won.length > 0 && (
        <div>
          <h3>{t.won}</h3>
          <div className="plates">
            {won.map((code) => (
              <Plate key={code} code={code} />
            ))}
          </div>
        </div>
      )}
      {missed.length > 0 && (
        <div>
          <h3>{t.missed}</h3>
          <ul className="missed">
            {missed.map((question, i) => (
              <li key={i}>{describe(question)}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="row">
        {missed.length > 0 && (
          <button type="button" className="btn" onClick={onRedo}>
            {t.redo}
          </button>
        )}
        {stop && (
          <a className={missed.length ? 'btn is-outline' : 'btn'} href={pagePath(locale, 'route')}>
            {t.toRoute}
          </a>
        )}
        <button type="button" className={missed.length || stop ? 'btn is-outline' : 'btn'} onClick={onAgain}>
          {t.again}
        </button>
        <a className="btn is-outline" href={pagePath(locale, 'games')}>
          {content.ui.games.back}
        </a>
      </div>
    </div>
  );
}
