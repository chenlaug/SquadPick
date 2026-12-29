import type { Platform } from "@/lib/types/Game";

type CreateRoomDTO = {
  playerCount: number;
  platform: Platform;
  maxPrice: number;
  genres: string[];
};

export type { CreateRoomDTO };
