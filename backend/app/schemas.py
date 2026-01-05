from datetime import datetime

from pydantic import BaseModel


class PostBase(BaseModel):
    title: str
    slug: str | None = None
    excerpt: str | None = None
    content: str
    published: bool = True


class PostCreate(PostBase):
    """Payload for creating a post."""

    pass


class PostUpdate(BaseModel):
    """Payload for updating a post."""

    title: str | None = None
    slug: str | None = None
    excerpt: str | None = None
    content: str | None = None
    published: bool | None = None


class PostOut(PostBase):
    """Response model for posts."""

    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


