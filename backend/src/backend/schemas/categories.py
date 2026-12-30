from pydantic import BaseModel, Field

from backend.schemas.feeds import FeedWithUnreadCountResponse


class CategoryCreate(BaseModel):
    name: str = Field(max_length=64)
    color: str = Field(min_length=7, max_length=7)
    position: int


class CategoryResponse(BaseModel):
    id: int
    name: str = Field(max_length=64)
    color: str = Field(min_length=7, max_length=7)
    position: int

    model_config = {"from_attributes": True}


class CategoryWithFeedsResponse(CategoryResponse):
    feeds: list[FeedWithUnreadCountResponse] = []
    unread_count: int
