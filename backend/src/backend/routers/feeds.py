from backend.routers.dependencies import get_current_user
from fastapi import HTTPException, APIRouter
import feedparser
import httpx
import ipaddress
import urllib
import socket
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from backend.database import get_db
from backend.models import Feed, User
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


@router.post("/preview")
def read_item(url: str):
    if not isFeedUrlSafe(url=url):
        raise HTTPException(status_code=400)

    feedResponse = httpx.get(url=url, timeout=7)
    feedResponse.raise_for_status()

    feedJson = feedparser.parse(feedResponse.content)
    return feedJson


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
            detail="Feed already exists"
        )

    new_feed = Feed(
        user_id=user.id,
        category_id=feed_data.category_id,
        name=feed_data.name,
        url=feed_data.url
    )


@router.get("/get")
async def get_feeds():
    pass


@router.delete("/delete")
async def delete_feed():
    pass
