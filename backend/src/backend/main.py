from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Depends, Response, Cookie
from sqlalchemy import select
import feedparser
import httpx
import ipaddress
import urllib
import socket
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.middleware.cors import CORSMiddleware


from backend.database import engine, Base, get_db
from backend.schemas import UserCreate, UserResponse, UserLogin
from backend.models import User
from backend.security import hash_password, verify_password, decode_access_token, create_access_token


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    yield

    await engine.dispose()


app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)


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
    response: Response,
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

    token = create_access_token(new_user.id)
    response.set_cookie(
        key="access_token",
        value=token,
        max_age=60*60,
        secure=False,
        samesite="lax",
        httponly=True
    )

    return new_user


@app.post("/login",
          response_model=UserResponse,
          status_code=200
          )
async def login(
    user_data: UserLogin,
    response: Response,
    db: AsyncSession = Depends(get_db),
):

    result = await db.execute(
        select(User).where(
            User.username == user_data.username
        )
    )

    user = result.scalar_one_or_none()
    if user is None or not verify_password(user_data.password, user.hashed_password):
        raise HTTPException(
            status_code=400,
            detail="Incorrect username or password"
        )

    token = create_access_token(user.id)

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        samesite="lax",
        secure=False,
        max_age=60*60
    )

    return user


async def get_current_user(
    access_token: str | None = Cookie(default=None),
    db: AsyncSession = Depends(get_db)
):
    if access_token is None:
        raise HTTPException(status_code=401, detail="Not authorized")

    user_id = decode_access_token(access_token)
    if user_id is None:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = await db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user


@app.get("/me", response_model=UserResponse)
async def me(user: User = Depends(get_current_user)):
    return user


@app.post("/logout")
async def logout(response: Response):
    response.delete_cookie("access_token")
    return {"ok": True}
