"use client";

import SideBar from "./_components/Sidebar/SideBar";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { FeedPageType } from "@/types/feedPage";
import { getFeedPage } from "@/lib/feedPageLib";
import { HttpError } from "@/lib/common";
import { useMainContext } from "../providers";
import UnauthorizedPage from "@/components/CommonPages/UnauthorizedPage/UnauthorizedPage";
import LoadingPage from "@/components/CommonPages/LoadingPage/LoadingPage";
import PageWindow from "./_components/Window/Window";

type Windows = "all" | "saved";

type LoadStatus = "loading" | "success" | "error";

type FeedContextType = {
  showingWindow: Windows;
  setShowingWindow: Dispatch<SetStateAction<Windows>>;
  loadStatus: LoadStatus;
  setLoadStatus: Dispatch<SetStateAction<LoadStatus>>;
  info: FeedPageType | null;
  setInfo: Dispatch<SetStateAction<FeedPageType | null>>;
  error: string | null;
  setError: Dispatch<SetStateAction<string | null>>;
};

export const feedContext = createContext<FeedContextType | null>(null);

export function useFeedContext() {
  const ctx = useContext(feedContext);
  if (!ctx) {
    throw new Error("Could not open mainContext");
  }
  return ctx;
}

export default function FeedPage() {
  const [showingWindow, setShowingWindow] = useState<Windows>("all");
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");
  const [info, setInfo] = useState<FeedPageType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { loginStatus, setLoginStatus, setUser } = useMainContext();

  function loadFeeds() {
    if (loginStatus !== "logged") {
      return;
    }
    setLoadStatus("loading");
    getFeedPage()
      .then((info) => {
        setInfo(info);
        setLoadStatus("success");
      })
      .catch((error) => {
        setInfo(null);
        if (error instanceof HttpError) {
          if (error.status == 401) {
            setLoginStatus("unregistered");
            setUser(null);
            return;
          }
          setError(error.message);
        } else {
          setError("Could not connect to server");
        }
        setLoadStatus("error");
        setInfo(null);
      });
  }

  useEffect(() => {
    loadFeeds();
  }, [loginStatus]);

  return (
    <feedContext.Provider
      value={{
        showingWindow,
        setShowingWindow,
        loadStatus,
        setLoadStatus,
        info,
        setInfo,
        error,
        setError,
      }}
    >
      {loginStatus === "checking" ? (
        <LoadingPage />
      ) : loginStatus === "logged" && loadStatus !== "error" ? (
        <div className="flex w-full">
          <SideBar />
          <PageWindow />
        </div>
      ) : loginStatus === "logged" ? (
        <div className="mt-16 flex flex-col w-full items-center text-lg gap-4">
          <p>Could not load feeds</p>
          <button
            className="button-colored text-base"
            onClick={() => loadFeeds()}
          >
            Try again
          </button>
        </div>
      ) : (
        <UnauthorizedPage />
      )}
    </feedContext.Provider>
  );
}
