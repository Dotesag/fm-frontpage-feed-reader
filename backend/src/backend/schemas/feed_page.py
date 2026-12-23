from backend.schemas.categories import CategoryWithFeedsResponse
from backend.schemas.feeds import FeedResponse
from pydantic import BaseModel


class FeedPageResponse(BaseModel):
    categories: list[CategoryWithFeedsResponse]
    uncategorized: list[FeedResponse]
