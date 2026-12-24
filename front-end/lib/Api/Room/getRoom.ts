import fetcher, { HttpError } from "@/lib/Api/fetch";
import type { Room } from "@/lib/types/Room";

const getRoom = async (code: string): Promise<Room | null> => {
  try {
    return await fetcher<Room>(`room/${code}`);
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) return null;
    throw error;
  }
};

export default getRoom;
