from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import posts
from app.core.config import settings
from app.db.init_db import init_db

app = FastAPI(title=settings.app_name, debug=settings.debug)

# Enable CORS for the frontend app.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API routes
app.include_router(posts.router, prefix="/api")


@app.on_event("startup")
async def on_startup() -> None:
    await init_db()


@app.get("/health", tags=["health"])
async def health() -> dict[str, str]:
    return {"status": "ok"}


