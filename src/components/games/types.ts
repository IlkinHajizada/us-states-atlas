import type { StopId } from '@/data/regions';
import type { StateCode } from '@/data/types';
import type { ViewBox } from '@/lib/geo';
import type { Question } from '@/lib/quiz';

export interface Session {
  questions: Question[];
  /** Map view that fits a small set of states. */
  view?: ViewBox | undefined;
  /** Set when this is the test of a learning stop. */
  stop?: StopId | undefined;
  /** Counts towards the best score. Repeats of missed questions do not. */
  ranked: boolean;
}

export interface Summary {
  correct: number;
  points: number;
  missed: Question[];
  won: StateCode[];
  seconds: number;
}

export interface Photo {
  src: string;
  caption: string;
  credit: string;
}
export type PhotoMap = Partial<Record<StateCode, Photo>>;
