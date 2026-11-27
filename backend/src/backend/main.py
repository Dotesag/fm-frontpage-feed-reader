from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy import select
import feedparser
import httpx
import ipaddress
import urllib
import socket
from sqlalchemy.ext.asyncio import AsyncSession


from backend.database import engine, Base, get_db
from backend.schemas import UserCreate, UserResponse
from backend.models import User
from backend.security import hash_password, verify_password


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    yield

    await engine.dispose()


app = FastAPI(lifespan=lifespan)


@app.get("/health")
def read_item():
    return {"status": "healthy"}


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


@app.post("/api/feeds/preview")
def read_item(url: str):
    if not isFeedUrlSafe(url=url):
        raise HTTPException(status_code=400)

    feedResponse = httpx.get(url=url, timeout=7)
    feedResponse.raise_for_status()

    feedJson = feedparser.parse(feedResponse.content)
    return feedJson


@app.post(
    "/register",
    response_model=UserResponse,
    status_code=201
)
async def register(
    user_data: UserCreate,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(User).where(
            User.email == user_data.email
        )
    )

    is_email_existing = result.scalar_one_or_none()

    if is_email_existing:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    result = await db.execute(
        select(User).where(
            User.username == user_data.username
        )
    )

    is_username_existing = result.scalar_one_or_none()

    if is_username_existing:
        raise HTTPException(
            status_code=400,
            detail="Username already taken"
        )

    hashed_password = hash_password(user_data.password)

    new_user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=hashed_password
    )

    db.add(new_user)

    await db.commit()

    await db.refresh(new_user)

    return new_user
