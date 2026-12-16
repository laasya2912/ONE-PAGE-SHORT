from app.routes.reports import router as reports_router
from app.routes.verification import router as verification_router
from app.routes.documents import router as documents_router
from app.routes.notifications import router as notifications_router
from app.routes.applications import router as applications_router
from contextlib import asynccontextmanager
from starlette.concurrency import run_in_threadpool

from app.routes.auth import router as auth_router
from app.services.auth_service import initialize_user_indexes
from fastapi import HTTPException
from app.config.database import check_database_connection
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Application startup
@asynccontextmanager
async def lifespan(app: FastAPI):

    await run_in_threadpool(initialize_user_indexes)

    yield

# Initialize FastAPI application
app = FastAPI(
    title="ONE PAGE SHORT API",
    description=(
        "AI-Powered Application Deficiency Detection "
        "and Rejection Prevention System"
    ),
    version="1.0.0",
    lifespan=lifespan
)

# Allowed frontend origins
origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174"
]

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Root endpoint
@app.get("/")
def root():
    return {
        "message": "Welcome to ONE PAGE SHORT API",
        "version": "1.0.0",
        "status": "running"
    }


# Health check endpoint
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "ONE PAGE SHORT Backend"
    }
    # Database health check
@app.get("/api/database/health")
def database_health():

    if check_database_connection():
        return {
            "status": "connected",
            "database": "one_page_short",
            "message": "MongoDB connected successfully"
        }

    raise HTTPException(
        status_code=503,
        detail="MongoDB connection failed"
    )
    # Register authentication routes
app.include_router(auth_router)
app.include_router(applications_router)
app.include_router(notifications_router)
app.include_router(documents_router)
app.include_router(verification_router)
app.include_router(reports_router)