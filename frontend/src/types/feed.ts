export type Feed = {
  id: number;
  categoryId: string;

  title: string;
  custom_name: string | null;
  description: string | null;
  link: string | null;
  faviconUrl: string | null;
  url: string;
  isHealthy: boolean;
};

export type APIFeed = {
  id: number;
  category_id: string;

  title: string;
  custom_name: string | null;
  description: string | null;
  link: string | null;
  favicon_url: string | null;
  url: string;
  is_healthy: boolean;
};

export type FeedWithUnreadCount = Feed & {
  unreadCount: number;
};

export type APIFeedWithUnreadCount = APIFeed & {
  unread_count: number;
};
