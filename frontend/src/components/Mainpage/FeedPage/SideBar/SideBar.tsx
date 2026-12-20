import { Feed } from "@/types/feed";
import { useFeedContext } from "../FeedPage";

export default function SideBar() {
  return (
    <div className="flex flex-col bg-bg-secondary h-full w-80 p-5">
      {/* <div className="flex flex-col">
        <p>All items</p>
        <p>Saved</p>
      </div> */}
      <div>
        <h3>Categories</h3>
      </div>
    </div>
  );
}
