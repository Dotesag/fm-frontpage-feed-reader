import { useEffect } from "react";
import { useFeedContext } from "../../page";
import "./sidebar.css";
import { FeedWithUnreadCount } from "@/types/feed";

export default function SideBar() {
  const { info, loadStatus, showingWindow, setShowingWindow } =
    useFeedContext();

  useEffect(() => {
    console.log(info);
  }, [info]);

  return (
    <div>
      <div className="bg-bg-secondary h-full w-80 p-5 border-r border-border">
        {loadStatus === "success" && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col">
              <div className="flex flex-col gap-3">
                <div
                  className={`sidebar-select-button ${showingWindow === "all" && "bg-accent-subtle text-accent"}`}
                  onClick={() => setShowingWindow("all")}
                >
                  <p>All items</p>
                  <p>{info.allUnreadCount}</p>
                </div>
                <div
                  className={`sidebar-select-button ${showingWindow === "saved" && "bg-accent-subtle text-accent"}`}
                  onClick={() => setShowingWindow("saved")}
                >
                  <p>Saved</p>
                  <p>{info.savedCount}</p>
                </div>
              </div>
            </div>
            <hr className="border-border-subtle mt-3" />
            <div>
              <h3 className="text-sm text-text-secondary tracking-wide pb-2">
                CATEGORIES
              </h3>
              <ul>
                {info.categories.map((category) => {
                  return (
                    <li key={category.id} className="category">
                      <div className="category-head">
                        <div className="category-name">
                          <div
                            className="category-color"
                            style={{
                              backgroundColor: category.color,
                            }}
                          ></div>
                          <h4>{category.name}</h4>
                        </div>
                        <p>{category.unreadCount}</p>
                      </div>
                      <ul>
                        {category.feeds.map((feed) => {
                          return <FeedItem feed={feed} key={feed.id} />;
                        })}
                      </ul>
                    </li>
                  );
                })}
                <li className="category">
                  <div className="category-head">
                    <div className="category-name">
                      <div className="category-color bg-text-secondary"></div>
                      <h4>Uncategorized</h4>
                    </div>
                    <p>{info.uncategorizedUnreadCount}</p>
                  </div>
                  <ul>
                    {info.uncategorized.map((feed) => {
                      return <FeedItem feed={feed} key={feed.id} />;
                    })}
                  </ul>
                </li>
              </ul>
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

function FeedItem({ feed }: { feed: FeedWithUnreadCount }) {
  return (
    <li className="flex items-center gap-2 pl-3 mb-2 justify-between">
      <div className="flex items-center gap-1.5">
        <div className="w-4 h-4 bg-accent rounded-sm flex items-center justify-center text-sm text-accent-subtle">
          {feed.title.trim().charAt(0)}
        </div>
        <p>{feed.title}</p>
      </div>
      <p className="text-sm text-text-tertiary">{feed.unreadCount}</p>
    </li>
  );
}
