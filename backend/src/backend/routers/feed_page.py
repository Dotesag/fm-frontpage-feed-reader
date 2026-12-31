from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from backend.database import get_db
from backend.models import Category, Feed, Post, User
from backend.routers.dependencies import get_current_user
from backend.schemas import FeedPageResponse

router = APIRouter(prefix="/feed-page", tags=["feed-page"])


@router.get("/get", response_model=FeedPageResponse)
async def get_categories_with_feeds(
    db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Category)
        .where(Category.user_id == user.id)
        .options(selectinload(Category.feeds))
        .order_by(Category.position)
    )
    categories = result.scalars().all()

    result = await db.execute(
        select(func.count(Post.id))
        .where(Post.user_id == user.id, Post.is_saved.is_(True))
    )
    saved_count = result.scalar_one()

    result = await db.execute(select(Post.feed_id, func.count(Post.id))
                              .where(Post.user_id == user.id, Post.is_read.is_(False))
                              .group_by(Post.feed_id)
                              )
    unread_posts = dict(result.all())

    all_unread_count = 0

    for category in categories:
        category_unread_count = 0

        feeds = category.feeds
        for feed in feeds:
            unread_count = unread_posts.get(feed.id, 0)

            feed.unread_count = unread_count
            category_unread_count += unread_count

        category.unread_count = category_unread_count
        all_unread_count += category_unread_count

    result = await db.execute(
        select(Feed).where(Feed.user_id == user.id, Feed.category_id.is_(None))
    )
    uncategorized_feeds = result.scalars().all()

    uncategorized_unread_count = 0
    for feed in uncategorized_feeds:
        unread_count = unread_posts.get(feed.id, 0)

        feed.unread_count = unread_count
        uncategorized_unread_count += unread_count

    all_unread_count += uncategorized_unread_count

    answer = {"categories": categories, "uncategorized": uncategorized_feeds,
              "all_unread_count": all_unread_count,
              "uncategorized_unread_count": uncategorized_unread_count,
              "saved_count": saved_count
              }

    return answer
