import { Feed } from "@/types/feed";
import SideBar from "./SideBar/SideBar";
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

  useEffect(() => {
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
        setInfo(null);
      });
  }, []);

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
      <SideBar />
    </feedContext.Provider>
  );
}
