import { API_URL, validateResult } from "./common";
import type {
  APICategoryWithFeeds,
  APIFeedPageType,
  CategoryWithFeeds,
  FeedPageType,
} from "@/types/feedPage";
import { APIFeedWithUnreadCount, FeedWithUnreadCount } from "@/types/feed";

export function mapApiFeed(
  apiFeed: APIFeedWithUnreadCount,
): FeedWithUnreadCount {
  const feed: FeedWithUnreadCount = {
    id: apiFeed.id,
    name: apiFeed.name,
    url: apiFeed.url,
    categoryId: apiFeed.category_id,
    unreadCount: apiFeed.unread_count,
  };
  return feed;
}

function mapApiCategoryWithFeeds(
  apiCategoryWithFeeds: APICategoryWithFeeds,
): CategoryWithFeeds {
  const categoryWithFeeds: CategoryWithFeeds = {
    id: apiCategoryWithFeeds.id,
    name: apiCategoryWithFeeds.name,
    color: apiCategoryWithFeeds.color,
    position: apiCategoryWithFeeds.position,
    feeds: apiCategoryWithFeeds.feeds.map(mapApiFeed),
    unreadCount: apiCategoryWithFeeds.unread_count,
  };
  return categoryWithFeeds;
}

export function mapApiFeedPage(apiFeedPage: APIFeedPageType): FeedPageType {
  const feedPage: FeedPageType = {
    categories: apiFeedPage.categories.map(mapApiCategoryWithFeeds),
    uncategorized: apiFeedPage.uncategorized.map(mapApiFeed),
    allUnreadCount: apiFeedPage.all_unread_count,
    uncategorizedUnreadCount: apiFeedPage.uncategorized_unread_count,
    savedCount: apiFeedPage.saved_count,
  };
  return feedPage;
}

export async function getFeedPage(): Promise<FeedPageType> {
  const res = await fetch(`${API_URL}/feed-page/get`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  const data = await validateResult<APIFeedPageType>(
    res,
    "Could not load Feeds or Categories",
  );

  const feedPage = mapApiFeedPage(data);

  return feedPage;
}
