import { statRanges } from "./statsRange";
type StatName = keyof typeof statRanges;

export const normalizeStat = (statName: StatName, value: number): number => {
  const { min, max } = statRanges[statName];
  // On s'assure que la valeur reste dans [0, 100]
  return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
};
