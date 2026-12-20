import { HttpError, API_URL, validateResult } from "./common";
import type {
  APICategoryWithFeeds,
  APIFeedPageType,
  CategoryWithFeeds,
  FeedPageType,
} from "@/types/feedPage";
import { mapApiFeed } from "./feedLib";

function mapApiCategoryWithFeeds(
  apiCategoryWithFeeds: APICategoryWithFeeds,
): CategoryWithFeeds {
  const categoryWithFeeds: CategoryWithFeeds = {
    id: apiCategoryWithFeeds.id,
    name: apiCategoryWithFeeds.name,
    color: apiCategoryWithFeeds.color,
    position: apiCategoryWithFeeds.position,
    feeds: apiCategoryWithFeeds.feeds.map(mapApiFeed),
  };
  return categoryWithFeeds;
}

export function mapApiFeedPage(apiFeedPage: APIFeedPageType): FeedPageType {
  const feedPage: FeedPageType = {
    categories: apiFeedPage.categories.map(mapApiCategoryWithFeeds),
    uncategorized: apiFeedPage.uncategorized.map(mapApiFeed),
  };
  return feedPage;
}
