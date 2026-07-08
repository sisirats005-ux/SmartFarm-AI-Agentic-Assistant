from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import logging
from .config import settings
from .database import engine, Base
from .routes import auth, advise, weather, pest, market, rag, voice

# Initialize logging configuration
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("smartfarm_backend")

# Create database tables at startup
logger.info("Initializing SQLite tables...")
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="SmartFarm AI Multi-Agent Backend Orchestrator",
    version="1.0.0"
)

# CORS configurations for local frontend accessibility
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For hackathon/demo development stability
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Attach API sub-routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(advise.router, prefix=settings.API_V1_STR)
app.include_router(weather.router, prefix=settings.API_V1_STR)
app.include_router(pest.router, prefix=settings.API_V1_STR)
app.include_router(market.router, prefix=settings.API_V1_STR)
app.include_router(rag.router, prefix=settings.API_V1_STR)
app.include_router(voice.router, prefix=settings.API_V1_STR)

@app.get("/")
def read_root():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": "1.0.0",
        "documentation": "/docs"
    }
