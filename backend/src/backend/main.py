from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.database import engine
from backend.routers.auth import router as auth_router
from backend.routers.categories import router as categories_router
from backend.routers.feed_page import router as feed_page_router
from backend.routers.feeds import router as feeds_router
from backend.routers.posts import router as posts_router


@asynccontextmanager
async def lifespan(app: FastAPI):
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

app.include_router(auth_router)
app.include_router(categories_router)
app.include_router(feeds_router)
app.include_router(feed_page_router)
app.include_router(posts_router)


@app.get("/health")
def read_item():
    return {"status": "healthy"}
