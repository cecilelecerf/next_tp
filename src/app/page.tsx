"use client"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { get } from "@/lib/apiClient";
import { safeParseWithLog } from "@/lib/zodUtils";
import { Pokemon, pokemonSchema, PokemonTypeId } from "@/types/pokemon";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { FilterTypes } from "@/components/FilterTypess";
import { Pokemons } from "@/components/Pokemons";

export default function Home() {
  const [limit, setLimit] = useState<number>(50)
  const [searchName, setSearchName] = useState<Pokemon["name"]>()
  const [selectedTypes, setSelectedTypes] = useState<PokemonTypeId[]>([])
  const observerTarget = useRef<HTMLDivElement>(null)

  const pokemonsQuery = useInfiniteQuery({
    queryKey: ["pokemons", "list", limit, searchName, selectedTypes],
    queryFn: async ({ pageParam = 0 }) => {
      const params = new URLSearchParams();
      params.set("limit", limit.toString());
      params.set("offset", pageParam.toString());
      if (searchName) params.set("name", searchName);
      selectedTypes.forEach((type) => params.append("types", type.toString()));
      console.log(`/pokemons?${params}`)
      const data = await get(`/pokemons?${params.toString()}`);
      return safeParseWithLog(pokemonSchema.array(), data);
    },
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage && lastPage.length === limit) {
        return allPages.length * limit;
      }
      return undefined;
    },
    initialPageParam: 0
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && pokemonsQuery.hasNextPage && !pokemonsQuery.isFetchingNextPage) {
          pokemonsQuery.fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [pokemonsQuery]);

  return (
    <div>

      <div className="mb-6">
        <div className="flex flex-col md:flex-row gap-5 mb-5">
          <Input
            placeholder="Rechercher un Pokémon"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="flex-1"
          />
          <div className="flex flex-col gap-2 w-64">
            <Label>Nombre de Pokémon à afficher : {limit}</Label>
            <Slider
              value={[limit]}
              onValueChange={(value) => setLimit(value[0])}
              max={100}
              step={5}
            />
          </div>
        </div>
        <FilterTypes selectedTypes={selectedTypes} setSelectedTypes={setSelectedTypes} />
      </div>

      <Pokemons pokemonsQuery={pokemonsQuery} />

      <div ref={observerTarget} className="h-10 mt-8">
        {pokemonsQuery.isFetchingNextPage && (
          <div className="text-center">Chargement de plus de Pokémons...</div>
        )}
      </div>
    </div>
  )


}
