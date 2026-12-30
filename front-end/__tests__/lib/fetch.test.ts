import { beforeEach, describe, expect, it, vi } from "vitest";

const loadFetcher = async () => (await import("@/lib/Api/fetch")).default;

const mockFetch = (response: Response) => {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

describe("fetcher", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_API_URL", "http://api.test");
  });

  it("appelle l'URL configurée et retourne le JSON", async () => {
    const fetchMock = mockFetch(Response.json([{ id: "1" }]));
    const fetcher = await loadFetcher();

    await expect(fetcher("games")).resolves.toEqual([{ id: "1" }]);
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith(
      "http://api.test/games",
      undefined,
    );
  });

  it("utilise localhost:3001 si aucune URL n'est configurée", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", "");
    const fetchMock = mockFetch(Response.json([]));
    const fetcher = await loadFetcher();

    await fetcher("games");

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3001/games",
      undefined,
    );
  });

  it("transmet les options à fetch", async () => {
    const fetchMock = mockFetch(Response.json({}));
    const fetcher = await loadFetcher();
    const options = { method: "POST", body: "{}" };

    await fetcher("games", options);

    expect(fetchMock).toHaveBeenCalledWith("http://api.test/games", options);
  });

  it.each([404, 500])("lève une erreur sur un statut %i", async (status) => {
    mockFetch(new Response(null, { status }));
    const fetcher = await loadFetcher();

    await expect(fetcher("games")).rejects.toMatchObject({
      name: "HttpError",
      message: `Erreur HTTP : ${status}`,
      status,
    });
  });

  it("propage les erreurs réseau", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("réseau")));
    const fetcher = await loadFetcher();

    await expect(fetcher("games")).rejects.toThrow("réseau");
  });
});
