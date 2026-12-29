from datetime import datetime
from typing import Any

from pydantic import BaseModel


class PostResponse(BaseModel):
    id: int
    feed_id: int

    is_read: bool
    is_saved: bool

    author: str | None = None
    title: str | None = None
    link: str | None = None
    description: str | None = None
    comments_link: str | None = None
    content: str | None = None

    guid: str | None = None

    enclosures: list[dict[str, Any]] | None = None

    published_at: datetime | None = None
    loaded_at: datetime

    model_config = {"from_attributes": True}


class PostUpdate(BaseModel):
    is_read: bool | None = None
    is_saved: bool | None = None
