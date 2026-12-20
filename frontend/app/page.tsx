"use client";
import Header from "@/components/Header/Header";
import Mainpage from "@/components/Mainpage/Mainpage";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import type { User } from "@/types/user";
import { getUser } from "@/lib/userLib";
import { HttpError } from "@/lib/common";

type MainContextType = {
  loginStatus: LoginStatus;
  setLoginStatus: Dispatch<SetStateAction<LoginStatus>>;
  showingPage: Pages;
  setShowingPage: Dispatch<SetStateAction<Pages>>;
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  error: string | null;
  setError: Dispatch<string | null>;
};

export type Pages =
  | "defaultPage"
  | "profilePage"
  | "loadingPage"
  | "errorPage"
  | "feedPage"
  | "digestPage"
  | "discoverPage";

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

export default function Page() {
  const [loginStatus, setLoginStatus] = useState<LoginStatus>("checking");
  const [showingPage, setShowingPage] = useState<Pages>("loadingPage");
  const [user, setUser] = useState<User | null>();
  const [error, setError] = useState<string | null>();

  useEffect(() => {
    setLoginStatus("checking");
    setShowingPage("loadingPage");
    getUser()
      .then((user) => {
        setUser(user);
        setLoginStatus("logged");
        setShowingPage("defaultPage");
      })
      .catch((error) => {
        setUser(null);
        if (error instanceof HttpError && error.status === 401) {
          setError(null);
          setLoginStatus("unregistered");
          setShowingPage("defaultPage");
        } else {
          setError("Server is not available. Try again later");
          setLoginStatus("unregistered");
          setShowingPage("errorPage");
        }
      });
  }, []);

  return (
    <mainContext.Provider
      value={{
        loginStatus,
        setLoginStatus,
        showingPage,
        setShowingPage,
        user,
        setUser,
        error,
        setError,
      }}
    >
      <Header />
      <Mainpage />
    </mainContext.Provider>
  );
}
