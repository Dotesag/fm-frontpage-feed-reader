import { useFeedContext } from "../page";
import "./sidebar.css";

export default function SideBar() {
  const { info, loadStatus } = useFeedContext();

  return (
    <div>
      <div className="bg-bg-secondary h-full w-80 p-5 border-r border-border">
        {loadStatus === "success" && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col">
              <div className="flex flex-col gap-3">
                <div className="sidebar-select-button">
                  <p>All items</p>
                  <p>{info.allUnreadCount}</p>
                </div>
                <div className="sidebar-select-button">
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
                          return (
                            <li key={feed.id} className="feed">
                              <p>{feed.name}</p>
                            </li>
                          );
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
                      return (
                        <li key={feed.id} className="pl-8">
                          <p>{feed.name}</p>
                        </li>
                      );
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
