import { APICategory, Category } from "./category";
import { APIFeedWithUnreadCount, FeedWithUnreadCount } from "./feed";

export type FeedPageType = {
  categories: CategoryWithFeeds[];
  uncategorized: FeedWithUnreadCount[];
  allUnreadCount: number;
  uncategorizedUnreadCount: number;
  savedCount: number;
};

export type APIFeedPageType = {
  categories: APICategoryWithFeeds[];
  uncategorized: APIFeedWithUnreadCount[];
  all_unread_count: number;
  uncategorized_unread_count: number;
  saved_count: number;
};

export type CategoryWithFeeds = Category & {
  feeds: FeedWithUnreadCount[];
  unreadCount: number;
};

export type APICategoryWithFeeds = APICategory & {
  feeds: APIFeedWithUnreadCount[];
  unread_count: number;
};
