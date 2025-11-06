import { useRouter } from "next/navigation"

export const Header = () => {
    const router = useRouter()
    return <header>
        <h1 onClick={() => router.push("/")} className="font-bold text-2xl mb-3">Pokedex</h1>
    </header>
}