from fastapi import APIRouter


router = APIRouter(prefix="/categories", tags=["categories"])


@router.post("/categories/create")
async def create_category():
    pass


@router.post("/categories/get")
async def get_categories():
    pass
