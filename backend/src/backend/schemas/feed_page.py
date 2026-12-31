from pydantic import BaseModel

from backend.schemas.categories import CategoryWithFeedsResponse
from backend.schemas.feeds import FeedWithUnreadCountResponse


class FeedPageResponse(BaseModel):
    categories: list[CategoryWithFeedsResponse]
    uncategorized: list[FeedWithUnreadCountResponse]
    all_unread_count: int
    uncategorized_unread_count: int
    saved_count: int
