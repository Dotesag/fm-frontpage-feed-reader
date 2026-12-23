from sqlalchemy import select
from backend.database import get_db
from backend.models import Feed, Post, User
from backend.routers.dependencies import get_current_user
from backend.schemas.posts import PostResponse
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

router = APIRouter(prefix="/posts", tags=["posts"])


@router.get("/get", response_model=list[PostResponse])
async def get_posts(feed_id: int, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):

    result = await db.execute(
        select(Feed)
        .where(
            Feed.user_id == user.id,
            Feed.id == feed_id
        )
    )
    is_feed_exist = result.scalar_one_or_none()

    if not is_feed_exist:
        raise HTTPException(
            status_code=404,
            detail="Feed not found"
        )

    result = await db.execute(
        select(Post)
        .where(
            Post.user_id == user.id,
            Post.feed_id == feed_id
        )
    )

    posts = result.scalars().all()

    return posts
