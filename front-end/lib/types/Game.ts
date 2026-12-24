enum Platform {
  PC = "PC",
  PLAYSTATION = "PLAYSTATION",
  XBOX = "XBOX",
  SWITCH = "SWITCH",
  MOBILE = "MOBILE",
}

type Game = {
  name: string;
  id: string;
  imageUrl: string | null;
  minPlayers: number;
  maxPlayers: number;
  priceCents: number;
  platforms: Platform[];
  genres: string[];
  createdAt: Date;
  updatedAt: Date;
};

export { Platform };
export type { Game };
