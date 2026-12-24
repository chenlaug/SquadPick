import fetcher from "@/lib/Api/fetch";
import type { Game } from "@/lib/types/Game";
import { cacheLife, cacheTag } from "next/cache";

const fetchGames = async (): Promise<Game[]> => {
  "use cache";
  cacheLife("hours");
  cacheTag("game");
  return fetcher<Game[]>("game");
};

const getGame = async (): Promise<Game[] | null> => {
  try {
    return await fetchGames();
  } catch (error) {
    console.error("Erreur dans getGame :", error);
    return null;
  }
};

export default getGame;
