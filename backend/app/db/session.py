from collections.abc import AsyncIterator

from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker

from app.core.config import settings

# Create an async engine; echo toggled by DEBUG flag.
engine = create_async_engine(settings.database_url, echo=settings.debug, future=True)

# Factory for async sessions.
AsyncSessionLocal = sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


async def get_session() -> AsyncIterator[AsyncSession]:
    """Yield an AsyncSession for FastAPI dependencies."""
    async with AsyncSessionLocal() as session:
        yield session


