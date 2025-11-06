
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Pokemon, PokemonType, PokemonTypeName } from "@/types/pokemon";
import { gradientTypeColors } from "@/utils/colorType";

type Props = Pokemon & {
    onClick?: () => void
}

export default function PokemonCard({ name, stats, types, image, onClick }: Props) {

    return (
        <Card
            className={cn(
                "h-60 rounded-2xl border-2 transition-all duration-300",
                "hover:scale-105 ",
                `bg-linear-to-b ${gradientTypeColors[types[0].name]}`
            )}
            onClick={onClick}
        >
            <CardHeader >
                <div className="flex justify-between items-center text-white  pb-0">

                    <CardTitle className="text-lg font-bold tracking-wide">{name}</CardTitle>
                    <div className="flex items-center gap-1 text-sm">
                        <span className="font-bold">{stats.HP}</span>
                        <span className="text-xs">HP</span>
                    </div>
                </div>
                <div className="flex gap-2">

                    {types.map((type) =>
                        <div className="flex items-center gap-2 mb-2  " key={type.id}>
                            <div className="p-1 bg-white/20 rounded-full">
                                <Image src={type.image} alt={type.name} height={16} width={16} />
                            </div>
                            <span className="capitalize text-sm">{type.name}</span>
                        </div>
                    )}
                </div>
            </CardHeader>

            <CardContent className="flex justify-center relative h-30 drop-shadow-lg">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-contain "
                />
            </CardContent>

            {/* <CardFooter className="flex flex-col items-start text-white px-4 pb-4">


                {/* {description && (
                    <p className="text-xs text-white/90 leading-snug">{description}</p>
                )} */}


            {/* Effet holo subtil */}
        </Card>
    );
}
