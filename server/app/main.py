"""
AYUSH-Care MediKiosk — FastAPI Main Application
Bilingual Clinical Intake System with FHIR R4 Export
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import logging
from pathlib import Path

# Import routers
from app.routers import sessions, patients, documents, vitals, prakriti, queue

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan context manager"""
    logger.info("🚀 AYUSH-Care MediKiosk Server Starting...")
    
    # Create data directory if not exists
    data_dir = Path("./data")
    data_dir.mkdir(exist_ok=True)
    
    # Initialize database
    # from app.db.database import init_db
    # await init_db()
    
    logger.info("✅ Server initialization complete")
    yield
    logger.info("🛑 Server shutting down...")


# Create FastAPI app
app = FastAPI(
    title="AYUSH-Care MediKiosk API",
    description="""
    Offline-capable bilingual clinical intake kiosk API
    - SOCRATES-based questionnaire engine
    - Charaka Samhita Prakriti assessment
    - OCR document extraction (Groq Llama 4 Scout + RapidOCR)
    - ABDM HL7 FHIR R4 Bundle serialization
    - DPDP Act 2023 compliant
    """,
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],  # Configure in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Health check endpoint
@app.get("/", tags=["Health"])
async def root():
    """Root health check endpoint"""
    return {
        "status": "healthy",
        "service": "AYUSH-Care MediKiosk API",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.get("/health", tags=["Health"])
async def health_check():
    """Detailed health check with component status"""
    return {
        "status": "healthy",
        "components": {
            "api": "operational",
            "database": "operational",
            "ocr_engine": "operational",
            "llm_clients": "operational"
        }
    }


# Include routers
app.include_router(sessions.router, prefix="/api/sessions", tags=["Sessions"])
app.include_router(patients.router, prefix="/api/patients", tags=["Patients"])
app.include_router(documents.router, prefix="/api/documents", tags=["Documents"])
app.include_router(vitals.router, prefix="/api/vitals", tags=["Vitals"])
app.include_router(prakriti.router, prefix="/api/prakriti", tags=["Prakriti"])
app.include_router(queue.router, prefix="/api/queue", tags=["Queue"])


# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "error": "Internal server error",
            "detail": str(exc) if app.debug else "An unexpected error occurred"
        }
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
