import { Feed } from "@/types/feed";
import { useFeedContext } from "../FeedPage";
import { useEffect, useState } from "react";

export default function SideBar() {
  const { info, loadStatus } = useFeedContext();
  const feedsCount =
    info?.categories.reduce(
      (accumulator, currCategory) => accumulator + currCategory.feeds.length,
      0,
    ) ?? 0;
  const totalFeedsCount = feedsCount + (info?.uncategorized.length ?? 0);

  return (
    <div>
      <div className="bg-bg-secondary h-full w-80 p-5">
        {loadStatus === "success" && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col">
              <div className="flex justify-between">
                <p>All items</p>
                <p>{totalFeedsCount}</p>
              </div>
              {/* <p>Saved</p> */}
            </div>
            <div>
              <h3 className="text-sm text-text-secondary tracking-wide">
                CATEGORIES
              </h3>
            </div>
          </div>
        )}
        {loadStatus === "loading" && (
          <div className="flex justify-center w-full h-1/3 items-center text-lg">
            Loading...
          </div>
        )}
      </div>
    </div>
  );
}
