import fetcher from "@/lib/Api/fetch";
import type { Game } from "@/lib/types/Game";
import { cacheLife, cacheTag } from "next/cache";

const getGame = async (): Promise<Game[] | null> => {
  "use cache";
  cacheLife("hours");
  cacheTag("game");
  try {
    return await fetcher<Game[]>("games");
  } catch (error) {
    console.error("Erreur dans getGame :", error);
    return null;
  }
};

export default getGame;
