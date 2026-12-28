import asyncio
from contextlib import asynccontextmanager, suppress

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.database import engine, async_session
from backend.routers.auth import router as auth_router
from backend.routers.categories import router as categories_router
from backend.routers.feed_page import router as feed_page_router
from backend.routers.feeds import refresh_all_feeds, router as feeds_router
from backend.routers.posts import router as posts_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    task = asyncio.create_task(refresh_loop(), name="feeds refresh task")
    yield
    task.cancel()
    with suppress(asyncio.CancelledError):
        await task
    await engine.dispose()


app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

app.include_router(auth_router)
app.include_router(categories_router)
app.include_router(feeds_router)
app.include_router(feed_page_router)
app.include_router(posts_router)


@app.get("/health")
def read_item():
    return {"status": "healthy"}


async def refresh_loop() -> None:
    while True:
        async with async_session() as db:
            await refresh_all_feeds(db)
        await asyncio.sleep(30*60)
