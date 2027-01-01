import { APIPost, Post } from "@/types/post";

export function mapApiPost(apiPost: APIPost): Post {
  const post: Post = {
    id: apiPost.id,
    feedId: apiPost.feed_id,

    isRead: apiPost.is_read,
    isSaved: apiPost.is_saved,

    author: apiPost.author,
    title: apiPost.title,
    link: apiPost.link,
    description: apiPost.description,
    commentsLink: apiPost.comments_link,
    content: apiPost.content,

    guid: apiPost.guid,

    enclosures: apiPost.enclosures,

    publishedAt: apiPost.published_at,
    loadedAt: apiPost.loaded_at,
  };
  return post;
}
