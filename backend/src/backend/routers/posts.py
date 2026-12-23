from backend.routers.dependencies import get_current_user
from fastapi import HTTPException, APIRouter
import ipaddress
import urllib
import socket
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession
from backend.database import get_db
from backend.models import Category, Feed, User
from fastapi import Depends
from backend.schemas import FeedCreate, FeedResponse

router = APIRouter(prefix="/posts", tags=["posts"])

# @router.get("/get")
