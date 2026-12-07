import { User } from "@/types/user";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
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
    credentials: "include",
  });

  if (!res.ok) {
    throw new HttpError(res.status);
  }

  const data: APIUser = await res.json();
  const user = APIUserToUser(data);
  return user;
}

export async function logout() {
  const res = await fetch(`${API_URL}/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  if (!res.ok) {
    throw new HttpError(res.status);
  }

  const data = await res.json();
  return data.ok;
}

export async function register(
  username: string,
  email: string,
  password: string,
) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    let message = "Registration failed. Please check your details";
    if (res.status >= 500) {
      message = "Server is not available. Try again later";
    } else if (res.status !== 422 && typeof data.detail === "string") {
      message = data.detail;
    }
    throw new HttpError(res.status, message);
  }

  const user = APIUserToUser(data);
  return user;
}

export async function login(username: string, password: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    let message: string = "Login failed. Please check your details";
    if (res.status >= 500) {
      message = "Server is not available. Try again later";
    } else if (res.status !== 422 && typeof data.detail === "string") {
      message = data.detail;
    }
    throw new HttpError(res.status, message);
  }

  const user = APIUserToUser(data);
  return user;
}
