from backend.routers.dependencies import get_current_user
from fastapi import HTTPException, APIRouter
import ipaddress
import urllib
import socket
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession
from backend.database import get_db
from backend.models import Category, Feed, User
from fastapi import Depends
from backend.schemas import FeedCreate, FeedResponse

router = APIRouter(prefix="/feeds", tags=["feeds"])


def isFeedUrlSafe(url: str) -> bool:
    try:
        parsedUrl = urllib.parse.urlsplit(url)
        if parsedUrl.scheme not in ["http", "https"] or not parsedUrl.hostname:
            return False

        parsedIp = socket.gethostbyname(parsedUrl.hostname)
        if ipaddress.ip_address(parsedIp).is_global:
            return True
        else:
            return False

    except:
        return False


@router.post("/create", response_model=FeedCreate)
async def create_feed(feed_data: FeedCreate, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    result = await db.execute(
        select(Feed).where(
            Feed.user_id == user.id,
            Feed.name == feed_data.name
        )
    )
    is_name_exist = result.scalar_one_or_none()

    if is_name_exist:
        raise HTTPException(
            status_code=400,
            detail="Feed with this name already exists"
        )

    result = await db.execute(
        select(Feed).where(
            Feed.user_id == user.id,
            Feed.url == feed_data.url
        )
    )
    is_url_exist = result.scalar_one_or_none()

    if is_url_exist:
        raise HTTPException(
            status_code=400,
            detail="Feed with this url already exists"
        )

    if feed_data.category_id is not None:
        result = await db.execute(
            select(Category).where(
                Category.user_id == user.id,
                Category.id == feed_data.category_id
            )
        )

        is_category_exist = result.scalar_one_or_none()

        if not is_category_exist:
            raise HTTPException(
                status_code=404,
                detail="Unknown Category"
            )

    if not isFeedUrlSafe(feed_data.url):
        raise HTTPException(
            status_code=400,
            detail="Bad url"
        )

    new_feed = Feed(
        user_id=user.id,
        category_id=feed_data.category_id,
        name=feed_data.name,
        url=feed_data.url
    )

    db.add(new_feed)

    await db.commit()

    await db.refresh(new_feed)

    return new_feed


@router.get("/get", response_model=list[FeedResponse])
async def get_feeds(db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    result = await db.execute(
        select(Feed).where(
            Feed.user_id == user.id
        )
    )

    feeds = result.scalars().all()

    return feeds


@router.delete("/delete/{feed_id}")
async def delete_feed(feed_id: int, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    result = await db.execute(
        select(Feed).where(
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

    await db.execute(
        delete(Feed).where(
            Feed.user_id == user.id,
            Feed.id == feed_id
        )
    )

    await db.commit()

    return {"ok": True}
