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
    name: str = Field(max_length=256)
    url: str
    category_id: int | None = None
