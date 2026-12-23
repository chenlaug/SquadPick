enum Platform {
  PC,
  PLAYSTATION,
  XBOX,
  SWITCH,
  MOBILE,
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
