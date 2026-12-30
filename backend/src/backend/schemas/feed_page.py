from pydantic import BaseModel

from backend.schemas.categories import CategoryWithFeedsResponse
from backend.schemas.feeds import FeedWithUnreadCountResponse


class FeedPageResponse(BaseModel):
    categories: list[CategoryWithFeedsResponse]
    uncategorized: list[FeedWithUnreadCountResponse]
    uncategorized_unread_count: int
