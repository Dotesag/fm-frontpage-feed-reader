import { useFeedContext } from "../../page";

export default function PageWindow() {
  const { showingWindow, info, loadStatus } = useFeedContext();

  return (
    <section className="w-full">
      {loadStatus === "success" && (
        <div className="flex items-end gap-4 border-b border-border-subtle px-14 pt-8 pb-4 w-full">
          <h1 className="text-xl font-semibold">
            {showingWindow === "all" ? "All Items" : "Saved Items"}
          </h1>
          {showingWindow === "all" && (
            <p className="text-text-secondary">{info.allUnreadCount} unread</p>
          )}
        </div>


      )}
    </section>
  );
}
