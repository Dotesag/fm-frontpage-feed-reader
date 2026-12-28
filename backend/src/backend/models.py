from datetime import datetime

from sqlalchemy import (
    Boolean,
    DateTime,
    ForeignKey,
    String,
    Text,
    UniqueConstraint,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from backend.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(32), unique=True)
    email: Mapped[str] = mapped_column(String(256), unique=True)
    hashed_password: Mapped[str] = mapped_column(String(256))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    categories: Mapped[list[Category]] = relationship(
        back_populates="user", cascade="all, delete-orphan", passive_deletes=True
    )
    feeds: Mapped[list[Feed]] = relationship(
        back_populates="user", cascade="all, delete-orphan", passive_deletes=True
    )


class Category(Base):
    __tablename__ = "categories"
    __table_args__ = (
        UniqueConstraint("user_id", "name", name="uq_categories_name_user_id"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"))
    name: Mapped[str] = mapped_column(String(64))
    color: Mapped[str] = mapped_column(String(7))
    position: Mapped[int] = mapped_column(default=0)

    user: Mapped[User] = relationship(
        back_populates="categories", passive_deletes=True)
    feeds: Mapped[list[Feed]] = relationship(
        back_populates="category", passive_deletes=True
    )


class Feed(Base):
    __tablename__ = "feeds"

    id: Mapped[int] = mapped_column(primary_key=True)
    category_id: Mapped[int | None] = mapped_column(
        ForeignKey("categories.id", ondelete="SET NULL"), nullable=True
    )
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"))

    title: Mapped[str] = mapped_column(String())
    custom_name: Mapped[str | None] = mapped_column(String())
    description: Mapped[str | None] = mapped_column(String())
    link: Mapped[str | None] = mapped_column(String())
    url: Mapped[str] = mapped_column(String())
    favicon_url: Mapped[str | None] = mapped_column(String())
    is_healthy: Mapped[bool] = mapped_column(Boolean())

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    user: Mapped[User] = relationship(back_populates="feeds")
    category: Mapped[Category | None] = relationship(
        back_populates="feeds", passive_deletes=True
    )
    posts: Mapped[list[Post]] = relationship(
        back_populates="feed", cascade="all, delete-orphan", passive_deletes=True
    )


class Post(Base):
    __tablename__ = "posts"
    __table_args__ = (
        UniqueConstraint("feed_id", "link", name="uq_posts_link_feed_id"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    feed_id: Mapped[int] = mapped_column(
        ForeignKey("feeds.id", ondelete="CASCADE"))
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"))

    is_read: Mapped[bool] = mapped_column(
        Boolean(), default=False, server_default="false"
    )
    is_saved: Mapped[bool] = mapped_column(
        Boolean(), default=False, server_default="false"
    )

    author: Mapped[str | None] = mapped_column(String(), nullable=True)
    title: Mapped[str] = mapped_column(String())
    link: Mapped[str] = mapped_column(String())
    description: Mapped[str | None] = mapped_column(Text(), nullable=True)
    comments_link: Mapped[str | None] = mapped_column(String(), nullable=True)
    content: Mapped[str | None] = mapped_column(String, nullable=True)

    guid: Mapped[str | None] = mapped_column(String(), nullable=True)

    enclosure_type: Mapped[str | None] = mapped_column(String(), nullable=True)
    enclosure_link: Mapped[str | None] = mapped_column(String(), nullable=True)

    source_link: Mapped[str | None] = mapped_column(String(), nullable=True)

    published_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    loaded_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    feed: Mapped[Feed] = relationship(
        back_populates="posts", passive_deletes=True)
    post_categories: Mapped[list[PostCategory]] = relationship(
        back_populates="post", cascade="all, delete-orphan", passive_deletes=True
    )


class PostCategory(Base):
    __tablename__ = "post_categories"
    __table_args__ = (
        UniqueConstraint("post_id", "name",
                         name="uq_post_categories_name_post_id"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    post_id: Mapped[int] = mapped_column(
        ForeignKey("posts.id", ondelete="CASCADE"))
    name: Mapped[str] = mapped_column(String())

    post: Mapped[Post] = relationship(
        back_populates="post_categories", passive_deletes=True
    )
