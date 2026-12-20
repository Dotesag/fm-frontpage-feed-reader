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

type Windows = "all" | "saved";

type FeedContextType = {
  window: Windows;
  setWindow: Dispatch<SetStateAction<Windows>>;
  feeds: Feed[];
  setFeeds: Dispatch<SetStateAction<Feed[]>>;
};

export const feedContext = createContext<FeedContextType | null>(null);

export function useMainContext() {
  const ctx = useContext(feedContext);
  if (!ctx) {
    throw new Error("Could not open mainContext");
  }
  return ctx;
}
export default function FeedPage() {
  return (
    <section>
      <SideBar />
    </section>
  );
}
