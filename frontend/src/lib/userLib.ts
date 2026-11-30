import { User } from "@/types/user";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
if (!API_URL) {
  throw new Error("Error during env request");
}

class HttpError extends Error {
  constructor(
    public status: number,
    message?: string,
  ) {
    super(message ?? `HTTP error: ${status}`);
    this.name = "HttpError";
  }
}

type APIUser = {
  id: number;
  username: string;
  email: string;
};

function APIUserToUser(apiUser: APIUser): User {
  const user: User = {
    id: apiUser.id,
    username: apiUser.username,
    email: apiUser.email,
  };
  return user;
}

export async function getUser(): Promise<User> {
  const res = await fetch(`${API_URL}/me`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  if (!res.ok) {
    throw new HttpError(res.status);
  }

  const data: APIUser = await res.json();
  const user = APIUserToUser(data);
  return user;
}
