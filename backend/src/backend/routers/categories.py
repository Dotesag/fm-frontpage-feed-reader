import re
from turtle import color

from fastapi import APIRouter
from backend.schemas import CategoryResponse, CategoryCreate
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException, Depends
from backend.database import get_db
from backend.models import Category, User
from backend.routers.dependencies import get_current_user

router = APIRouter(prefix="/categories", tags=["categories"])


def is_color(color: str) -> bool:
    hex_color = re.compile(r"#[0-9a-fA-F]{6}")
    return hex_color.fullmatch(color) is not None


@router.post("/create", response_model=CategoryResponse)
async def create_category(category_data: CategoryCreate, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    if not is_color(category_data.color):
        raise HTTPException(
            status_code=400,
            detail="Incorrect color"
        )

    result = await db.execute(
        select(Category).where(
            Category.name == category_data.name,
            Category.user_id == user.id
        )
    )

    is_name_exist = result.scalar_one_or_none()

    if is_name_exist:
        raise HTTPException(
            status_code=400,
            detail="Category already exists"
        )

    new_category = Category(
        user_id=user.id,
        name=category_data.name,
        color=category_data.color,
        position=category_data.position
    )

    db.add(new_category)

    await db.commit()

    await db.refresh(new_category)

    return new_category


@router.get("/get", response_model=list[CategoryResponse])
async def get_categories(db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    result = await db.execute(
        select(Category).where(
            Category.user_id == user.id
        )
    )

    user_categories = result.scalars().all()

    return user_categories


@router.delete("/delete/{category_id}")
async def delete_category(category_id: int, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    result = await db.execute(
        select(Category).where(
            Category.user_id == user.id,
            Category.id == category_id
        )
    )
    is_category_exist = result.scalar_one_or_none()

    if not is_category_exist:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    await db.execute(
        delete(Category).where(
            Category.user_id == user.id,
            Category.id == category_id
        )
    )
    await db.commit()

    return {"ok": True}
