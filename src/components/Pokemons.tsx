import { Pokemon } from "@/types/pokemon"
import { InfiniteData, UseInfiniteQueryResult } from "@tanstack/react-query"
import { match } from "ts-pattern"
import PokemonCard from "./PokemonCard"
import { Spinner } from "./ui/spinner"
import { useRouter } from "next/navigation"

type Props = { pokemonsQuery: UseInfiniteQueryResult<InfiniteData<Pokemon[]>> }

export const Pokemons = ({ pokemonsQuery }: Props) => {
    const router = useRouter()
    return match(pokemonsQuery)
        .with({ status: "error" }, () => "errpr")
        .with({ status: "pending" }, () => <Spinner />)
        .with({ status: "success" }, ({ data: pokemons }) => {
            const allPokemons = pokemons.pages.flat();
            if (allPokemons.length === 0) return <p>Pas de pokémon</p>
            return <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                {
                    allPokemons.map((pokemon, index) =>
                        <PokemonCard key={`${pokemon.id}-${index}`} {...pokemon} onClick={() => router.push(`/${pokemon.id}`)} />
                    )
                }
            </div>
        })
        .exhaustive()
}