from pydantic import BaseModel, Field, EmailStr

class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=32)
    email: EmailStr
    password: str = Field(min_length=8)


class UserLogin(BaseModel):
    username: str = Field(min_length=3, max_length=32)
    password: str = Field(min_length=8)


class UserResponse(BaseModel):
    id: int
    username: str = Field(min_length=3, max_length=32)
    email: EmailStr

    model_config = {
        "from_attributes": True
    }


class FeedResponse(BaseModel):
    id: int
    name: str = Field(max_length=256)
    url: str = Field(max_length=512)
    category_id: int | None

    model_config = {
        "from_attributes": True
    }


class FeedCreate(BaseModel):
    name: str = Field(max_length=256)
    url: str = Field(max_length=512)
    category_id: int | None = None


class CategoryResponse(BaseModel):
    id: int
    name: str = Field(max_length=64)
    color: str = Field(min_length=7, max_length=7)
    position: int

    model_config = {
        "from_attributes": True
    }


class CategoryWithFeedsResponse(CategoryResponse):
    feeds: list[FeedResponse] = []


class FeedPageResponse(BaseModel):
    categories: list[CategoryWithFeedsResponse]
    uncategorized: list[FeedResponse]


class CategoryCreate(BaseModel):
    name: str = Field(max_length=64)
    color: str = Field(min_length=7, max_length=7)
    position: int
