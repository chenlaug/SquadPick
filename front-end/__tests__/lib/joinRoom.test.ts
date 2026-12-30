import { describe, expect, it, vi } from "vitest";
import joinRoom from "@/lib/Api/Room/joinRoom";

const code = "5F54C957AB807EBE";

const mockFetch = (response: Response) => {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

describe("joinRoom", () => {
  it("envoie le pseudo en JSON et retourne le code de la room", async () => {
    const fetchMock = mockFetch(Response.json({ code }));

    await expect(joinRoom(code, "Bob")).resolves.toBe(code);

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/room\/5F54C957AB807EBE\/join$/);
    expect(options).toEqual({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pseudo: "Bob" }),
    });
  });

  it("propage l'erreur si la room n'existe pas", async () => {
    mockFetch(new Response(null, { status: 404 }));

    await expect(joinRoom("UNKNOWN", "Bob")).rejects.toThrow(
      "Erreur HTTP : 404",
    );
  });

  it("propage l'erreur si la room est pleine", async () => {
    mockFetch(new Response(null, { status: 409 }));

    await expect(joinRoom(code, "Bob")).rejects.toThrow("Erreur HTTP : 409");
  });

  it("propage les erreurs réseau", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("réseau")));

    await expect(joinRoom(code, "Bob")).rejects.toThrow("réseau");
  });
});
