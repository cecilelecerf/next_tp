import { Stats, statsSchema } from "@/types/pokemon";

type statRanges = Record<keyof Stats, { min: number; max: number }>;

export const statRanges: statRanges = {
  HP: { min: 10, max: 140 },
  attack: { min: 20, max: 102 },
  defense: { min: 20, max: 110 },
  speed: { min: 20, max: 110 },
  specialAttack: { min: 20, max: 110 },
  specialDefense: { min: 20, max: 105 },
  special_attack: { min: 20, max: 110 },
  special_defense: { min: 20, max: 105 },
};
