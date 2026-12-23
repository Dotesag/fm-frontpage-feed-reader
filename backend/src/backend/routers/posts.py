from sqlalchemy import select
from backend.database import get_db
from backend.models import Feed, Post, User
from backend.routers.dependencies import get_current_user
from backend.schemas.posts import PostResponse, PostUpdate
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
    feed = result.scalar_one_or_none()

    if not feed:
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


@router.patch("/{post_id}", )
async def read_post(post_id: int, new_data: PostUpdate, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    result = await db.execute(
        select(Post)
        .where(
            Post.user_id == user.id,
            Post.id == post_id
        )
    )

    post = result.scalar_one_or_none()
    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    if new_data.is_read is not None:
        post.is_read = new_data.is_read
    if new_data.is_saved is not None:
        post.is_saved = new_data.is_saved

    await db.commit()
    await db.refresh(post)

    return post
