import { APICategory, Category } from "./category";
import { APIFeed, Feed } from "./feed";

export type FeedPageType = {
  categories: CategoryWithFeeds[];
  uncategorized: Feed[];
};

export type APIFeedPageType = {
  categories: APICategoryWithFeeds[];
  uncategorized: APIFeed[];
};

export type CategoryWithFeeds = Category & {
  feeds: Feed[];
};

export type APICategoryWithFeeds = APICategory & {
  feeds: APIFeed[];
};
