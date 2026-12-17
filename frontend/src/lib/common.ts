export const API_URL = process.env.NEXT_PUBLIC_API_URL;
if (!API_URL) {
  throw new Error("Error during env request");
}

export class HttpError extends Error {
  constructor(
    public status: number,
    message?: string,
  ) {
    super(message ?? `HTTP error: ${status}`);
    this.name = "HttpError";
  }
}

export async function validateResult<T>(
  result: Response,
  errorMessage: string,
): Promise<T> {
  const data = await result.json();

  if (!result.ok) {
    let message = errorMessage;
    if (result.status >= 500) {
      message = "Server is not available. Try again later";
    } else if (result.status !== 422 && typeof data.detail === "string") {
      message = data.detail;
    }
    throw new HttpError(result.status, message);
  }

  return data;
}
