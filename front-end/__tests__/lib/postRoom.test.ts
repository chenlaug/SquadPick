import { describe, expect, it, vi } from "vitest";
import postRoom from "@/lib/Api/Room/postRoom";
import { Platform } from "@/lib/types/Game";

const body = {
  playerCount: 4,
  platform: Platform.PC,
  maxPrice: 5,
  genres: ["Action"],
};

describe("postRoom", () => {
  it("envoie la room en JSON et retourne son code", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ code: "5F54C957AB807EBE" }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(postRoom(body)).resolves.toEqual({ code: "5F54C957AB807EBE" });

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/room$/);
    expect(options).toEqual({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  });

  it("propage l'erreur si l'API refuse la room", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 400 })),
    );

    await expect(postRoom(body)).rejects.toThrow("Erreur HTTP : 400");
  });
});
