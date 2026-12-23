from datetime import datetime
from pydantic import BaseModel, Field


class PostResponse(BaseModel):
    id: int
    feed_id: int

    is_read: bool
    is_saved: bool

    author: str
    title: str
    link: str
    description: str
    commnts_link: str

    guid: str

    enclosure_type: str
    enclosure_link: str

    source_link: str

    published_at: str
    loaded_at: datetime

    model_config = {"from_attributes": True}
