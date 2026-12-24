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
// TODO MODIFER
type Room = {
  id: string;
  code: string;
  playerCount: number;
  platform: Platform;
  maxPrice: number;
  genres: string[];
};
export type { CreatedRoom, CreateRoomBody, Room };
