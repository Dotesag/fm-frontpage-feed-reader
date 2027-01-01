import { APIFeed, Feed } from "@/types/feed";
import { HttpError, API_URL, validateResult } from "./common";

export function mapApiFeed(apiFeed: APIFeed): Feed {
  const feed: Feed = {
    id: apiFeed.id,
    categoryId: apiFeed.category_id,

    title: apiFeed.title,
    custom_name: apiFeed.custom_name,
    description: apiFeed.description,
    link: apiFeed.link,
    faviconUrl: apiFeed.favicon_url,
    url: apiFeed.url,
    isHealthy: apiFeed.is_healthy,
  };
  return feed;
}

export async function createFeed(
  name: string,
  url: string,
  category_id: number,
): Promise<Feed> {
  const res = await fetch(`${API_URL}/feeds/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, url, category_id }),
    credentials: "include",
  });

  const data = await validateResult<APIFeed>(
    res,
    "Could not create feed. Please check your details",
  );

  const feed = mapApiFeed(data);

  return feed;
}

export async function getFeeds(): Promise<Feed[]> {
  const res = await fetch(`${API_URL}/feeds/get`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  const data = await validateResult<APIFeed[]>(res, "Could not load feeds");

  const feeds = data.map(mapApiFeed);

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
