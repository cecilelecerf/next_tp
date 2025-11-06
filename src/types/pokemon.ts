import { z } from "zod";

export const pokemonTypeNameSchema = z.enum([
  "Feu",
  "Eau",
  "Plante",
  "Poison",
  "Vol",
  "Normal",
  "Insecte",
  "Fée",
  "Électrik",
  "Sol",
  "Spectre",
  "Dragon",
  "Combat",
  "Ténèbres",
  "Acier",
  "Psy",
  "Glace",
  "Roche",
]);
export type PokemonTypeName = z.infer<typeof pokemonTypeNameSchema>;
const pokemonTypeIdSchema = z.number().brand("type");
export type PokemonTypeId = z.infer<typeof pokemonTypeIdSchema>;
export const pokemonTypeSchema = z.object({
  id: pokemonTypeIdSchema,
  name: pokemonTypeNameSchema,
  image: z.url(),
});

export type PokemonType = z.infer<typeof pokemonTypeSchema>;

export const evolutionSchema = z.object({
  name: z.string(),
  pokedexId: z.number(),
});

export const statsSchema = z.object({
  HP: z.number(),
  speed: z.number(),
  attack: z.number(),
  defense: z.number(),
  specialAttack: z.number(),
  specialDefense: z.number(),
  special_attack: z.number(),
  special_defense: z.number(),
});
export type Stats = z.infer<typeof statsSchema>;

export const pokemonSchema = z.object({
  id: z.number(),
  pokedexId: z.number(),
  name: z.string(),
  image: z.url(),
  sprite: z.url(),
  stats: statsSchema,
  generation: z.number(),
  evolutions: evolutionSchema.array(),
  types: pokemonTypeSchema.array(),
});

export type Pokemon = z.infer<typeof pokemonSchema>;
