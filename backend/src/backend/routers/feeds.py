import ipaddress
import socket
import urllib
from urllib.parse import urljoin

import requests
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


def load_xml_from_url(url: str) -> bytes:
    max_redirects = 5
    for _ in range(max_redirects):
        if not is_feed_url_safe(url):
            return b""

        r = requests.get(url, timeout=7, allow_redirects=False)

        is_redirect = r.is_redirect

        if is_redirect:
            url = urljoin(url, r.headers["Location"])
        else:
            r.raise_for_status()
            return r.content

    return b""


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

    new_feed = Feed(
        user_id=user.id,
        category_id=feed_data.category_id,
        name=feed_data.name,
        url=feed_data.url,
        is_healthy=True,  # Change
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
