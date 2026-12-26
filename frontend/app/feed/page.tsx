"use client";

import SideBar from "./_components/SideBar";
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
import { useRouter } from "next/navigation";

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
  const [info, setInfo] = useState<FeedPageType | null>();
  const [error, setError] = useState<string | null>();

  const { user } = useMainContext();
  const router = useRouter();

  function loadFeeds() {
    setLoadStatus("loading");
    getFeedPage()
      .then((info) => {
        setInfo(info);
        setLoadStatus("success");
      })
      .catch((error) => {
        setInfo(null);
        if (error instanceof HttpError) {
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
  }, []);

  // useEffect(() => {
  //   if (!user) {
  //     router.push("/");
  //   }
  // }, []);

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
      {loadStatus !== "error" ? (
        <SideBar />
      ) : (
        <div className="mt-16 flex flex-col w-full items-center text-lg gap-4">
          <p>Could not load feeds</p>
          <button
            className="button-colored text-base"
            onClick={() => loadFeeds()}
          >
            Try again
          </button>
        </div>
      )}
    </feedContext.Provider>
  );
}
