/**
 * Performs a uniform, unbiased in-place Fisher-Yates shuffle on a copy of the array.
 */
export const shuffleArray = <T>(array: T[]): T[] => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/**
 * Draws `count` distinct items, each with a probability proportional to its weight
 * (weighted sampling without replacement, Efraimidis–Spirakis).
 */
export const weightedSample = <T>(array: T[], count: number, weight: (item: T) => number): T[] =>
  array
    // key = log(u) / w instead of u^(1/w): same order, but no precision loss for large weights
    .map(item => ({ item, key: Math.log(1 - Math.random()) / Math.max(weight(item), Number.MIN_VALUE) }))
    .sort((a, b) => b.key - a.key)
    .slice(0, count)
    .map(({ item }) => item);
