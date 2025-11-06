"use client"

import { get } from "@/lib/apiClient"
import { safeParseWithLog } from "@/lib/zodUtils"
import { PokemonType, PokemonTypeId, PokemonTypeName, pokemonTypeSchema } from "@/types/pokemon"
import { useQuery } from "@tanstack/react-query"
import { match } from "ts-pattern"
import { Badge } from "./ui/badge"
import { Dispatch, SetStateAction } from "react"
import { Spinner } from "./ui/spinner"
import Image from "next/image"
type Props = { selectedTypes: PokemonTypeId[], setSelectedTypes: Dispatch<SetStateAction<PokemonTypeId[]>> }

export const FilterTypes = ({ selectedTypes, setSelectedTypes }: Props) => {
    const typesQuery = useQuery({
        queryKey: ["types", "list"],
        queryFn: () => get(`/types`).then((data) => safeParseWithLog(pokemonTypeSchema.array(), data))

    })
    const handleClick = (type: PokemonType) => {
        setSelectedTypes((prev) => prev.includes(type.id) ? prev.filter((p) => p !== type.id) : [...prev, type.id])
    }

    return match(typesQuery)
        .with({ status: "error" }, () => "error")
        .with({ status: "pending" }, () => <Spinner />)
        .with({ status: "success" }, ({ data: types }) => <div className="flex gap-2 flex-wrap">
            {types.map((type) =>
                <Badge
                    key={type.id}
                    className="hover:bg-gray-200"
                    variant={selectedTypes.includes(type.id) ? "default" : "outline"}
                    onClick={() => handleClick(type)}>
                    <Image src={type.image} width={10} height={10} alt={type.name} />{type.name}
                </Badge>
            )}
        </div>).exhaustive()

}