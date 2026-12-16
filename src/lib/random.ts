/** A source of numbers in [0, 1). Tests pass a fixed one. */
export type Rng = () => number;

export const randomInt = (max: number, rng: Rng = Math.random) => Math.floor(rng() * max);

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1, rng);
    [result[i], result[j]] = [result[j] as T, result[i] as T];
  }
  return result;
}
