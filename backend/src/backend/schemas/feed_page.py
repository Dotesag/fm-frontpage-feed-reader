from pydantic import BaseModel

from backend.schemas.categories import CategoryWithFeedsResponse
from backend.schemas.feeds import FeedResponse


class FeedPageResponse(BaseModel):
    categories: list[CategoryWithFeedsResponse]
    uncategorized: list[FeedResponse]
