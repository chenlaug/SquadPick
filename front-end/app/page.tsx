import getGame from "@/lib/Api/Game/getGame";
import GameCard from "@/components/Card/gameCard";

export default async function Page() {
  const games = await getGame();

  return (
    <div>
      <h1>Game Library</h1>
      {games?.length === 0 ? (
        <p>No games available.</p>
      ) : (
        <div>
          {games?.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
