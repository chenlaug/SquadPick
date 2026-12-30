const baseUrl: string =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export class HttpError extends Error {
  constructor(public readonly status: number) {
    super(`Erreur HTTP : ${status}`);
    this.name = "HttpError";
  }
}

const fetcher = async <T>(url: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${baseUrl}/${url}`, options);

  if (!response.ok) {
    throw new HttpError(response.status);
  }

  return response.json() as Promise<T>;
};

export default fetcher;
