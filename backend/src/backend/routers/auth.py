from fastapi import HTTPException, Depends, Response, APIRouter
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from backend.database import get_db
from backend.schemas import UserCreate, UserResponse, UserLogin
from backend.models import User
from backend.security import hash_password, verify_password, create_access_token

from backend.routers.dependencies import get_current_user

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=201
)
async def register(
    user_data: UserCreate,
    response: Response,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(User).where(
            User.email == user_data.email
        )
    )

    is_email_existing = result.scalar_one_or_none()

    if is_email_existing:
        raise HTTPException(
            status_code=400,
            detail="Email already taken"
        )

    result = await db.execute(
        select(User).where(
            User.username == user_data.username
        )
    )

    is_username_existing = result.scalar_one_or_none()

    if is_username_existing:
        raise HTTPException(
            status_code=400,
            detail="Username already taken"
        )

    hashed_password = hash_password(user_data.password)

    new_user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=hashed_password
    )

    db.add(new_user)

    await db.commit()

    await db.refresh(new_user)

    token = create_access_token(new_user.id)
    response.set_cookie(
        key="access_token",
        value=token,
        max_age=60*60,
        secure=False,
        samesite="lax",
        httponly=True
    )

    return new_user


@router.post("/login",
          response_model=UserResponse,
          status_code=200
          )
async def login(
    user_data: UserLogin,
    response: Response,
    db: AsyncSession = Depends(get_db),
):

    result = await db.execute(
        select(User).where(
            User.username == user_data.username
        )
    )

    user = result.scalar_one_or_none()
    if user is None or not verify_password(user_data.password, user.hashed_password):
        raise HTTPException(
            status_code=400,
            detail="Incorrect username or password"
        )

    token = create_access_token(user.id)

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        samesite="lax",
        secure=False,
        max_age=60*60
    )

    return user


@router.get("/me", response_model=UserResponse)
async def me(user: User = Depends(get_current_user)):
    return user


@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie("access_token")
    return {"ok": True}
