"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { get } from "@/lib/apiClient";
import { safeParseWithLog } from "@/lib/zodUtils";
import { Pokemon, pokemonSchema, pokemonTypeSchema, statsSchema } from "@/types/pokemon";
import { match } from "ts-pattern";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { bgTypeColors, gradientTypeColors } from "@/utils/colorType";
import { normalizeStat } from "@/utils/normalizedStat";
import { statRanges } from "@/utils/statsRange";
import { Spinner } from "@/components/ui/spinner";
import PokemonCard from "@/components/PokemonCard";

export default function PokemonPage() {
    const { pokemonId } = useParams();
    console.log(pokemonId)
    const router = useRouter();

    const query = useQuery({
        queryKey: ["pokemons", pokemonId],
        queryFn: () =>
            get(`/pokemons/${pokemonId}`).then((data) =>
                safeParseWithLog(pokemonSchema, data)
            ),
    });
    return match(query)
        .with({ status: "error" }, () => (
            <div className="p-8 text-red-500">Erreur lors du chargement du Pokémon</div>
        ))
        .with({ status: "pending" }, () => (
            <div className="p-8 text-gray-500">Chargement...</div>
        ))
        .with({ status: "success" }, ({ data: pokemon }) => (
            <div className="p-8 max-w-4xl mx-auto space-y-6">
                <Button onClick={() => router.back()} variant="outline">
                    ← Retour
                </Button>

                <div className="flex flex-col md:flex-row items-center gap-8">
                    <Image
                        src={pokemon.image}
                        alt={pokemon.name}
                        width={200}
                        height={200}
                        className="rounded-lg"
                    />

                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold">
                            {pokemon.name} #{pokemon.pokedexId}
                        </h1>

                        <div className="flex gap-2 flex-wrap">
                            {pokemon.types.map((type) => (
                                <Badge
                                    key={type.id}
                                    className={`bg-linear-to-r ${gradientTypeColors[type.name]} text-white`}
                                >
                                    {type.name}
                                </Badge>
                            ))}
                        </div>

                        <div className="space-y-1 mt-4">
                            <p>
                                <strong>Génération :</strong> {pokemon.generation}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6">
                    <h2 className="text-xl font-semibold mb-2">Stats</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {(Object.entries(pokemon.stats) as [keyof typeof statRanges, number][]).map(([stat, value]) => {
                            const pourcentage = normalizeStat(stat, value)
                            return (
                                <div key={stat} className="bg-gray-100 p-3 rounded-lg">
                                    <p className="font-medium">{stat}</p>
                                    <p className="text-lg font-bold">{value}</p>
                                    <div className="w-full bg-gray-50 h-2 rounded-full overflow-hidden">
                                        <div className={`h-full ${bgTypeColors[pokemon.types[0].name]}`} style={{ width: `${pourcentage}%` }}></div>
                                    </div>
                                </div>

                            )
                        })}
                    </div>
                </div>

                {pokemon.evolutions.length > 0 && (
                    <div className="mt-6">
                        <h2 className="text-xl font-semibold mb-2">Évolutions</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                            <PokemonEvolution ids={pokemon.evolutions.map((evolution) => evolution.pokedexId)} />

                        </div>
                    </div>
                )}
            </div>
        ))
        .exhaustive();
}


const PokemonEvolution = ({ ids }: { ids: Pokemon["id"][] }) => {
    const router = useRouter()
    const queries = useQueries({
        queries: ids.map((id) => ({
            queryKey: ["pokemon", id],
            queryFn: () =>
                get(`/pokemons/${id}`).then((data) =>
                    safeParseWithLog(pokemonSchema, data)
                ),
        })),
    });

    return match(queries)
        .when((qs) => qs.some(({ status }) => status === "error"), () => "error")
        .when((qs) => qs.some(({ status }) => status === "pending"), () => <Spinner />)
        .when((qs) => qs.every(({ status }) => status === "success"), (qs) => {
            const pokemons = qs.map(q => q.data).filter(Boolean) as Pokemon[];

            return pokemons.map((pokemon) => <PokemonCard {...pokemon} onClick={() => router.push(`/${pokemon.id}`)} />)
        })
        .otherwise(() => "error")
}