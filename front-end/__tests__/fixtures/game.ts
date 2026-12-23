import type Game from "@/lib/types/Game";

export const createGame = (overrides: Partial<Game> = {}): Game => ({
  id: "game-1",
  name: "Overcooked",
  imageUrl: "/overcooked.png",
  minPlayers: 1,
  maxPlayers: 4,
  priceCents: 1999,
  // L'API renvoie des chaînes, alors que l'enum Platform du front est numérique.
  platforms: ["PC", "SWITCH"] as unknown as Game["platforms"],
  genres: ["Coop", "Party"],
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-01-01"),
  ...overrides,
});
