import fetcher from "@/lib/Api/fetch";
import type { CreateRoomDTO } from "@/lib/DTO/roomDTO";
import { CreatedRoom } from "@/lib/types/Room";

const postRoom = (body: CreateRoomDTO): Promise<CreatedRoom> => {
  return fetcher<CreatedRoom>("room", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
};

export default postRoom;
