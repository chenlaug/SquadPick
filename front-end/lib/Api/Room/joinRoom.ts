import fetcher from "@/lib/Api/fetch";

const joinRoom = async (code: string, pseudo: string): Promise<string> => {
  const response = await fetcher<{ code: string }>(`room/${code}/join`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pseudo }),
  });
  return response.code;
};

export default joinRoom;
