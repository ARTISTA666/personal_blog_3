from collections.abc import Sequence
import re

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db
from app.db.models import Post
from app.schemas import PostCreate, PostOut, PostUpdate

router = APIRouter(prefix="/posts", tags=["posts"])


def _slugify(text: str) -> str:
    """Create a URL-friendly slug from text."""
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug or "post"


async def _ensure_unique_slug(
    session: AsyncSession, desired_slug: str, exclude_id: int | None = None
) -> str:
    """Ensure the slug is unique, appending a numeric suffix if needed."""
    candidate = desired_slug
    suffix = 1
    while True:
        conditions = [Post.slug == candidate]
        if exclude_id is not None:
            conditions.append(Post.id != exclude_id)
        result = await session.execute(select(Post).where(*conditions))
        if result.scalars().first() is None:
            return candidate
        suffix += 1
        candidate = f"{desired_slug}-{suffix}"


async def _get_post_or_404(post_id: int, session: AsyncSession) -> Post:
    result = await session.execute(select(Post).where(Post.id == post_id))
    post = result.scalars().first()
    if not post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
    return post


@router.get("/", response_model=list[PostOut])
async def list_posts(
    limit: int = 20,
    offset: int = 0,
    session: AsyncSession = Depends(get_db),
) -> Sequence[Post]:
    """List posts with pagination."""
    limit = min(limit, 100)
    result = await session.execute(
        select(Post).order_by(Post.created_at.desc()).offset(offset).limit(limit)
    )
    return list(result.scalars().all())


@router.get("/{post_id}", response_model=PostOut)
async def get_post(post_id: int, session: AsyncSession = Depends(get_db)) -> Post:
    """Get a single post by ID."""
    return await _get_post_or_404(post_id, session)


@router.post("/", response_model=PostOut, status_code=status.HTTP_201_CREATED)
async def create_post(
    payload: PostCreate, session: AsyncSession = Depends(get_db)
) -> Post:
    """Create a new post."""
    slug_source = payload.slug or payload.title
    slug = await _ensure_unique_slug(session, _slugify(slug_source))
    post = Post(
        title=payload.title,
        slug=slug,
        excerpt=payload.excerpt,
        content=payload.content,
        published=payload.published,
    )

    session.add(post)
    try:
        await session.commit()
    except IntegrityError:
        await session.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists"
        )
    await session.refresh(post)
    return post


@router.put("/{post_id}", response_model=PostOut)
async def update_post(
    post_id: int, payload: PostUpdate, session: AsyncSession = Depends(get_db)
) -> Post:
    """Update a post."""
    post = await _get_post_or_404(post_id, session)
    data = payload.model_dump(exclude_unset=True)

    if "title" in data:
        post.title = data["title"]
    if "excerpt" in data:
        post.excerpt = data["excerpt"]
    if "content" in data:
        post.content = data["content"]
    if "published" in data and data["published"] is not None:
        post.published = data["published"]

    if "slug" in data or "title" in data:
        slug_source = data.get("slug") or data.get("title") or post.title
        new_slug = await _ensure_unique_slug(session, _slugify(slug_source), post.id)
        post.slug = new_slug

    await session.commit()
    await session.refresh(post)
    return post


@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_post(post_id: int, session: AsyncSession = Depends(get_db)) -> None:
    """Delete a post."""
    post = await _get_post_or_404(post_id, session)
    await session.delete(post)
    await session.commit()


