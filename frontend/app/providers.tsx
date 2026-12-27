"use client";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";
import type { User } from "@/types/user";
import { useEffect } from "react";
import { getUser } from "@/lib/userLib";
import { HttpError } from "@/lib/common";
import Header from "@/components/Header/Header";
import Login from "@/components/Login/Login";
import ErrorPage from "@/components/CommonPages/ErrorPage/ErrorPage";

type MainContextType = {
  loginStatus: LoginStatus;
  setLoginStatus: Dispatch<SetStateAction<LoginStatus>>;
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  error: string | null;
  setError: Dispatch<string | null>;
};

export type LoginStatus =
  | "unregistered"
  | "registering"
  | "logging"
  | "logged"
  | "checking";

export const mainContext = createContext<MainContextType | null>(null);

export function useMainContext() {
  const ctx = useContext(mainContext);
  if (!ctx) {
    throw new Error("Could not open mainContext");
  }
  return ctx;
}

export default function Provider({ children }: { children: React.ReactNode }) {
  const [loginStatus, setLoginStatus] = useState<LoginStatus>("checking");
  const [user, setUser] = useState<User | null>();
  const [error, setError] = useState<string | null>();

  useEffect(() => {
    setLoginStatus("checking");
    getUser()
      .then((user) => {
        setUser(user);
        setLoginStatus("logged");
      })
      .catch((error) => {
        setUser(null);
        if (error instanceof HttpError && error.status === 401) {
          setError(null);
          setLoginStatus("unregistered");
        } else {
          setError("Server is not available. Try again later");
          setLoginStatus("unregistered");
        }
      });
  }, []);

  return (
    <mainContext.Provider
      value={{
        loginStatus,
        setLoginStatus,
        user,
        setUser,
        error,
        setError,
      }}
    >
      <Header />
      <div className="flex flex-1 min-h-0 relative">
        {!error ? children : <ErrorPage error="Could not connect to server" />}
        <Login />
      </div>
    </mainContext.Provider>
  );
}
