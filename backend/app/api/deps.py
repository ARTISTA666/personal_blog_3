from collections.abc import AsyncIterator

from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_session


async def get_db() -> AsyncIterator[AsyncSession]:
    """Provide a DB session dependency for request handlers."""
    async for session in get_session():
        yield session


