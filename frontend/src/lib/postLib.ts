import { APIPost, Post } from "@/types/post";
import { API_URL, HttpError, validateResult } from "./common";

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

export async function getFeedPosts(feedId: number): Promise<Post[]> {
  const params = new URLSearchParams({ feed_id: String(feedId) });
  const res = await fetch(`${API_URL}/posts/get?${params}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  const data = await validateResult<APIPost[]>(res, "Could not load posts");

  const posts = data.map(mapApiPost);

  return posts;
}
