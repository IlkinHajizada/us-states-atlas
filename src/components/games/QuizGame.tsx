import { useEffect, useState } from 'react';
import type { StopId } from '@/atlases/types';
import { useContent } from '@/i18n/client';
import type { Edition } from '@/i18n/types';
import { fitPlaces } from '@/lib/geo';
import { regionName, textOf } from '@/lib/names';
import { getProgress } from '@/lib/progress';
import { buildQuiz, poolPlaces, stopQuiz, type Pool, type QuizId } from '@/lib/quiz';
import { shuffle } from '@/lib/random';
import { Play } from './Play';
import { Result } from './Result';
import type { PhotoMap, Session, Summary } from './types';

interface Props {
  edition: Edition;
  quiz: QuizId;
  photos?: PhotoMap;
}

const COUNTS = [10, 20, 99];

type Phase =
  | { name: 'setup' }
  | { name: 'play'; session: Session; round: number }
  | { name: 'result'; session: Session; summary: Summary };

export default function QuizGame({ edition, quiz, photos = {} }: Props) {
  const content = useContent(edition);
  const { atlas } = content;
  const t = content.ui.games.setup;
  const [pool, setPool] = useState<Pool>('all');
  const [count, setCount] = useState(10);
  const [phase, setPhase] = useState<Phase>({ name: 'setup' });

  const play = (session: Session) => {
    setPhase({ name: 'play', session, round: Date.now() });
    window.scrollTo(0, 0);
  };

  const start = (from: Pool, howMany: number) => {
    const progress = getProgress(atlas.id);
    const places = poolPlaces(atlas, from, progress);
    const questions = buildQuiz(content, quiz, {
      count: howMany,
      pool: places,
      progress,
      photos: new Set(Object.keys(photos)) as ReadonlySet<keyof PhotoMap>,
    });
    const small = from !== 'all' && from !== 'weak' && places.length < 10;
    play({ questions, view: small ? fitPlaces(atlas.map, places, 40, 260) : undefined, ranked: true });
  };

  const startStop = (stop: StopId) => {
    const places = atlas.stops.find((s) => s.id === stop)?.places ?? [];
    play({
      questions: stopQuiz(content, stop),
      view: fitPlaces(atlas.map, places, 40, 260),
      stop,
      ranked: false,
    });
  };

  // Links from the learning route (?stop=…) and the plate collection (?pool=weak) skip the setup.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const stop = atlas.stops.find((s) => s.id === params.get('stop'));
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
              {atlas.regions.map((id) => (
                <option key={id} value={id}>
                  {regionName(content, id)}
                </option>
              ))}
            </optgroup>
            <optgroup label={t.stop}>
              {atlas.stops.map(({ id }) => (
                <option key={id} value={`stop:${id}`}>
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
