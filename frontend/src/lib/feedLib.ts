import { Feed } from "@/types/feed";
import { HttpError, API_URL } from "./common";

type APIFeed = {
  id: number;
  name: string;
  url: string;
  categoryId: string;
};

function APIFeedToFeed(apiFeed: APIFeed): Feed {
  const feed: Feed = {
    id: apiFeed.id,
    name: apiFeed.name,
    url: apiFeed.url,
    categoryId: apiFeed.categoryId,
  };
  return feed;
}
