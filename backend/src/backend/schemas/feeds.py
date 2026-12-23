from pydantic import BaseModel, Field


class FeedResponse(BaseModel):
    id: int
    name: str = Field(max_length=256)
    url: str
    category_id: int | None

    model_config = {
        "from_attributes": True
    }


class FeedCreate(BaseModel):
    name: str = Field(max_length=256)
    url: str
    category_id: int | None = None
