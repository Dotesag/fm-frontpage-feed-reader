export type APIPost = {
  id: number;
  feed_id: number;

  is_read: boolean;
  is_saved: boolean;

  author: string | null;
  title: string | null;
  link: string | null;
  description: string | null;
  comments_link: string | null;
  content: string | null;

  guid: string | null;

  enclosures: Record<string, any>[] | null;

  published_at: Date | null;
  loaded_at: Date;
};

export type Post = {
  id: number;
  feedId: number;

  isRead: boolean;
  isSaved: boolean;

  author: string | null;
  title: string | null;
  link: string | null;
  description: string | null;
  commentsLink: string | null;
  content: string | null;

  guid: string | null;

  enclosures: Record<string, any>[] | null;

  publishedAt: Date | null;
  loadedAt: Date;
};
