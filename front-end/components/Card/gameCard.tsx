import type { Game } from "@/lib/types/Game";
import Image from "next/image";

export default function GameCard({ game }: { game: Game }) {
  return (
    <div key={game.id}>
      <p>Name: {game.name}</p>
      <Image
        src={game.imageUrl || "/default-image.jpg"}
        alt={game.name}
        width={200}
        height={200}
        loading="eager"
      />
      <p>
        player range: {game.minPlayers} - {game.maxPlayers}
      </p>
      <p> Price: ${(game.priceCents / 100).toFixed(2)}</p>
      <p>Platforms: {game.platforms.join(", ")}</p>
      <p>Genres: {game.genres.join(", ")}</p>
    </div>
  );
}
