import type { Platform } from "@/lib/types/Game";

type CreateRoomBody = {
  playerCount: number;
  platform: Platform;
  maxPrice: number;
  genres: string[];
};

type CreatedRoom = {
  code: string;
};

export type { CreateRoomBody, CreatedRoom };
