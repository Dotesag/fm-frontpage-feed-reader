from pydantic import BaseModel, Field


class FeedResponse(BaseModel):
    id: int
    category_id: int | None

    title: str
    custom_name: str | None
    description: str | None
    link: str | None
    favicon_url: str | None
    url: str
    is_healthy: bool

    model_config = {"from_attributes": True}


class FeedCreate(BaseModel):
    url: str
    custom_name: str | None = None
    category_id: int | None = None


class FeedWithUnreadCountResponse(FeedResponse):
    unread_count: int
