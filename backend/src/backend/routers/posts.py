from fastapi import APIRouter

router = APIRouter(prefix="/posts", tags=["posts"])

# @router.get("/get")
