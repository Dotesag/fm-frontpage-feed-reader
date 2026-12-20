from backend.routers.dependencies import get_current_user
from fastapi import APIRouter
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from backend.database import get_db
from backend.models import Category, Feed, User
from fastapi import Depends
from backend.schemas import FeedPageResponse

router = APIRouter(prefix="/feed-page", tags=["feed-page"])


@router.get("/get", response_model=FeedPageResponse)
async def get_categories_with_feeds(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Category).where(
            Category.user_id == user.id
        ).options(
            selectinload(Category.feeds)
        ).order_by(Category.position)
    )
    categories = result.scalars().all()

    result = await db.execute(
        select(Feed).where(
            Feed.user_id == user.id,
            Feed.category_id.is_(None)
        )
    )
    uncategorized = result.scalars().all()

    answer = {
        "categories": categories,
        "uncategorized": uncategorized
    }

    return answer
