import fetcher from "@/lib/Api/fetch";
import type { CreatedRoom, CreateRoomBody } from "@/lib/types/Room";

const postRoom = (body: CreateRoomBody): Promise<CreatedRoom> =>
  fetcher<CreatedRoom>("room", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

export default postRoom;
