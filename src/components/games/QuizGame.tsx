import { useEffect, useState } from 'react';
import type { Locale } from '@/config/locales';
import { STOPS } from '@/data/atlas';
import { REGION_IDS, type StopId } from '@/data/types';
import { useContent } from '@/i18n/client';
import { fitStates } from '@/lib/geo';
import { textOf } from '@/lib/names';
import { getProgress } from '@/lib/progress';
import { buildQuiz, poolStates, stopQuiz, type Pool, type QuizId } from '@/lib/quiz';
import { shuffle } from '@/lib/random';
import { Play } from './Play';
import { Result } from './Result';
import type { PhotoMap, Session, Summary } from './types';

interface Props {
  locale: Locale;
  quiz: QuizId;
  photos?: PhotoMap;
}

const COUNTS = [10, 20, 99];

type Phase =
  | { name: 'setup' }
  | { name: 'play'; session: Session; round: number }
  | { name: 'result'; session: Session; summary: Summary };

export default function QuizGame({ locale, quiz, photos = {} }: Props) {
  const content = useContent(locale);
  const t = content.ui.games.setup;
  const [pool, setPool] = useState<Pool>('all');
  const [count, setCount] = useState(10);
  const [phase, setPhase] = useState<Phase>({ name: 'setup' });

  const play = (session: Session) => {
    setPhase({ name: 'play', session, round: Date.now() });
    window.scrollTo(0, 0);
  };

  const start = (from: Pool, howMany: number) => {
    const states = poolStates(from, getProgress());
    const questions = buildQuiz(quiz, {
      count: howMany,
      pool: states,
      progress: getProgress(),
      civics: content.about.civics,
      photos: new Set(Object.keys(photos)) as ReadonlySet<keyof PhotoMap>,
    });
    const small = from !== 'all' && from !== 'weak' && states.length < 10 && !states.includes('AK');
    play({ questions, view: small ? fitStates(states, 40, 260) : undefined, ranked: true });
  };

  const startStop = (stop: StopId) => {
    const states = STOPS.find((s) => s.id === stop)?.states ?? [];
    play({ questions: stopQuiz(stop), view: fitStates(states, 40, 260), stop, ranked: false });
  };

  // Links from the learning route (?stop=…) and the plate collection (?pool=weak) skip the setup.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const stop = STOPS.find((s) => s.id === params.get('stop'));
    const timer = window.setTimeout(() => {
      if (stop) startStop(stop.id);
      else if (params.get('pool') === 'weak') {
        setPool('weak');
        start('weak', 10);
      }
    });
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once, on arrival
  }, []);

  if (phase.name === 'play') {
    const { session } = phase;
    return (
      <Play
        key={phase.round}
        session={session}
        content={content}
        photos={photos}
        onQuit={() => setPhase({ name: 'setup' })}
        onFinish={(summary) => {
          setPhase({ name: 'result', session, summary });
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  if (phase.name === 'result') {
    const { session, summary } = phase;
    const again = () => {
      if (session.stop) startStop(session.stop);
      else if (session.ranked) start(pool, count);
      else play({ ...session, questions: shuffle(session.questions) });
    };
    return (
      <Result
        quiz={quiz}
        session={session}
        summary={summary}
        content={content}
        locale={locale}
        onAgain={again}
        onRedo={() =>
          play({ ...session, questions: shuffle(summary.missed), stop: undefined, ranked: false })
        }
      />
    );
  }

  return (
    <form
      className="setup"
      onSubmit={(event) => {
        event.preventDefault();
        start(pool, count);
      }}
    >
      {quiz !== 'civics' && (
        <label>
          {t.pool}
          <select value={pool} onChange={(e) => setPool(e.target.value as Pool)}>
            <option value="all">{t.all}</option>
            <option value="weak">{t.weak}</option>
            <optgroup label={t.region}>
              {REGION_IDS.map((id) => (
                <option key={id} value={id}>
                  {content.ui.regions[id]}
                </option>
              ))}
            </optgroup>
            <optgroup label={t.stop}>
              {STOPS.map(({ id }) => (
                <option key={id} value={id}>
                  {textOf(content.about.stops, id).name}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
      )}
      <label>
        {t.count}
        <select value={count} onChange={(e) => setCount(+e.target.value)}>
          {COUNTS.map((n) => (
            <option key={n} value={n}>
              {n === 99 ? t.everything : n}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn">
        {t.start}
      </button>
    </form>
  );
}
