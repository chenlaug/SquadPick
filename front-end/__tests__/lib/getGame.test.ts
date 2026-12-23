import { cacheLife, cacheTag } from "next/cache";
import { beforeEach, describe, expect, it, vi } from "vitest";
import fetcher from "@/lib/Api/fetch";
import getGame from "@/lib/Api/Game/getGame";
import { createGame } from "../fixtures/game";

vi.mock("@/lib/Api/fetch", () => ({ default: vi.fn() }));
// cacheLife et cacheTag ne fonctionnent que dans le runtime Next.js.
vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

describe("getGame", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("retourne les jeux de l'endpoint games", async () => {
    const games = [createGame()];
    vi.mocked(fetcher).mockResolvedValue(games);

    await expect(getGame()).resolves.toEqual(games);
    expect(fetcher).toHaveBeenCalledExactlyOnceWith("games");
  });

  it("configure le cache avec le tag game pour quelques heures", async () => {
    vi.mocked(fetcher).mockResolvedValue([]);

    await getGame();

    expect(cacheLife).toHaveBeenCalledExactlyOnceWith("hours");
    expect(cacheTag).toHaveBeenCalledExactlyOnceWith("game");
  });

  it("log l'erreur et retourne null si l'appel échoue", async () => {
    const error = new Error("Erreur HTTP : 500");
    vi.mocked(fetcher).mockRejectedValue(error);
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(getGame()).resolves.toBeNull();
    expect(consoleError).toHaveBeenCalledWith("Erreur dans getGame :", error);
  });
});
