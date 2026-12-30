import fetcher from "@/lib/Api/fetch";

const joinRoom = async (
  code: string,
  pseudo: string,
): Promise<string | null> => {
  try {
    const reponse = await fetcher<{ code: string }>(`room/${code}/join`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pseudo }),
    });
    return reponse.code;
  } catch (error) {
    throw error;
  }
};

export default joinRoom;
