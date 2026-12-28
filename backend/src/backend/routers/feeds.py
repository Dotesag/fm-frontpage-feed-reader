import asyncio
import ipaddress
import socket
import urllib
import feedparser

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from backend.database import get_db
from backend.models import Category, Feed, User
from backend.routers.dependencies import get_current_user
from backend.schemas import FeedCreate, FeedResponse

router = APIRouter(prefix="/feeds", tags=["feeds"])


def is_feed_url_safe(url: str) -> bool:
    try:
        parsedUrl = urllib.parse.urlsplit(url)
        if parsedUrl.scheme not in ["http", "https"] or not parsedUrl.hostname:
            return False

        parsed_ips = socket.getaddrinfo(parsedUrl.hostname, None)
        for ip in parsed_ips:
            is_ip_addresses_global = ipaddress.ip_address(ip[4][0]).is_global
            if not is_ip_addresses_global:
                return False
        return True

    except ValueError, OSError:
        return False


@router.post("/create", response_model=FeedResponse)
async def create_feed(
    feed_data: FeedCreate,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Feed).where(Feed.user_id == user.id,
                           Feed.name == feed_data.name)
    )
    is_name_exist = result.scalar_one_or_none()

    if is_name_exist:
        raise HTTPException(
            status_code=400, detail="Feed with this name already exists"
        )

    result = await db.execute(
        select(Feed).where(Feed.user_id == user.id, Feed.url == feed_data.url)
    )
    is_url_exist = result.scalar_one_or_none()

    if is_url_exist:
        raise HTTPException(
            status_code=400, detail="Feed with this url already exists")

    if feed_data.category_id is not None:
        result = await db.execute(
            select(Category).where(
                Category.user_id == user.id, Category.id == feed_data.category_id
            )
        )

        is_category_exist = result.scalar_one_or_none()

        if not is_category_exist:
            raise HTTPException(status_code=404, detail="Unknown Category")

    if not is_feed_url_safe(feed_data.url):
        raise HTTPException(status_code=400, detail="Bad url")

    data: feedparser.FeedParserDict = feedparser.parse(feed_data.url)

    if data.status >= 400 or data.bozo == 1:
        new_feed = Feed(
            user_id=user.id,
            category_id=feed_data.category_id,
            title="Unknown",
            custom_name=feed_data.custom_name,
            url=feed_data.url,
            is_healthy=False,
        )
    else:
        feed = data.feed
        image = feed.get("image") or {}

        new_feed = Feed(
            user_id=user.id,
            category_id=feed_data.category_id,
            title=feed.get("title") or "No title",
            custom_name=feed_data.custom_name,
            description=feed.get("subtitle") or feed.get("description"),
            link=feed.get("link"),
            favicon_url=image.get("href") or image.get("url"),
            url=feed_data.url,
            is_healthy=True,
        )

    db.add(new_feed)

    await db.commit()

    await db.refresh(new_feed)

    return new_feed


@router.get("/get", response_model=list[FeedResponse])
async def get_feeds(
    db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)
):
    result = await db.execute(select(Feed).where(Feed.user_id == user.id))

    feeds = result.scalars().all()

    return feeds


@router.delete("/delete/{feed_id}")
async def delete_feed(
    feed_id: int,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Feed).where(Feed.user_id == user.id, Feed.id == feed_id)
    )

    is_feed_exist = result.scalar_one_or_none()

    if not is_feed_exist:
        raise HTTPException(status_code=404, detail="Feed not found")

    await db.execute(delete(Feed).where(Feed.user_id == user.id, Feed.id == feed_id))

    await db.commit()

    return {"ok": True}


async def refresh_all_feeds(db: AsyncSession):
    result = await db.execute(
        select(Feed)
    )
    feeds = result.scalars().all()

    for feed in feeds:
        url = feed.url
        data = await asyncio.to_thread(feedparser.parse, url)
        if data.status >= 400 or data.bozo == 1:
            feed.is_healthy = False
        else:
            loaded_feed = data.feed
            image = loaded_feed.get("image") or {}

            feed.title = loaded_feed.get("title") or "No title"
            feed.description = loaded_feed.get(
                "subtitle") or loaded_feed.get("description")
            feed.link = loaded_feed.get("link")
            feed.favicon_url = image.get("href") or image.get("url")
            feed.is_healthy = True

    await db.commit()
