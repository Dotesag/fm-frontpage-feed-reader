import { User } from "@/types/user";
import { API_URL, HttpError, validateResult } from "./common";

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
  const res = await fetch(`${API_URL}/auth/me`, {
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
  const res = await fetch(`${API_URL}/auth/logout`, {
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
): Promise<User> {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
    credentials: "include",
  });

  const data = await validateResult<APIUser>(
    res,
    "Registration failed. Please check your details",
  );

  const user = APIUserToUser(data);
  return user;
}

export async function login(username: string, password: string): Promise<User> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
    credentials: "include",
  });

  const data = await validateResult<APIUser>(
    res,
    "Login failed. Please check your details",
  );

  const user = APIUserToUser(data);
  return user;
}
