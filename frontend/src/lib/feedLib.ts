import { Feed } from "@/types/feed";
import { HttpError, API_URL, validateResult } from "./common";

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

export async function createFeed(
  name: string,
  url: string,
  categoryId: number,
): Promise<Feed> {
  const res = await fetch(`${API_URL}/feeds/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, url, categoryId }),
    credentials: "include",
  });

  const data = await validateResult<Feed>(
    res,
    "Could not create feed. Please check your details",
  );

  const feed = APIFeedToFeed(data);

  return feed;
}

export async function getFeeds(): Promise<Feed[]> {
  const res = await fetch(`${API_URL}/feeds/get`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  const data = await validateResult<Feed[]>(res, "Could not load feeds");

  const feeds = data.map(APIFeedToFeed);

  return feeds;
}

export async function deleteFeed(feed_id: number) {
  const res = await fetch(`${API_URL}/feeds/delete/${feed_id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  if (!res.ok) {
    throw new HttpError(res.status);
  }

  const data = await res.json();

  return data.ok;
}
