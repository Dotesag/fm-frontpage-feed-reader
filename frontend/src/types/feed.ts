export type Feed = {
  id: number;
  name: string;
  url: string;
  categoryId: string;
};

export type APIFeed = {
  id: number;
  name: string;
  url: string;
  category_id: string;
};

export type FeedWithUnreadCount = Feed & {
  unreadCount: number;
};

export type APIFeedWithUnreadCount = APIFeed & {
  unread_count: number;
};
