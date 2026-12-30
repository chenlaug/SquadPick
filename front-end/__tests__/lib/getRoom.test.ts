import { describe, expect, it, vi } from "vitest";
import getRoom from "@/lib/Api/Room/getRoom";
import { Platform } from "@/lib/types/Game";
import type { Room } from "@/lib/types/Room";

const room: Room = {
  id: "room-1",
  code: "5F54C957AB807EBE",
  playerCount: 4,
  platform: Platform.PC,
  maxPrice: 5,
  genres: ["Action"],
};

const mockFetch = (response: Response) => {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

describe("getRoom", () => {
  it("retourne la room correspondant au code", async () => {
    const fetchMock = mockFetch(Response.json(room));

    await expect(getRoom(room.code)).resolves.toEqual(room);
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/room\/5F54C957AB807EBE$/);
  });

  it("retourne null si la room n'existe pas", async () => {
    mockFetch(new Response(null, { status: 404 }));

    await expect(getRoom("UNKNOWN")).resolves.toBeNull();
  });

  it("propage les autres erreurs HTTP", async () => {
    mockFetch(new Response(null, { status: 500 }));

    await expect(getRoom(room.code)).rejects.toThrow("Erreur HTTP : 500");
  });

  it("propage les erreurs réseau", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("réseau")));

    await expect(getRoom(room.code)).rejects.toThrow("réseau");
  });
});
