"""
Prakriti (Ayurvedic constitution) assessment router
Deterministic Charaka Samhita arithmetic — no LLM delegation
"""

from fastapi import APIRouter, HTTPException, status
from app.models.schemas import PrakritiAssessmentCreate, PrakritiAssessmentResponse, DoshaDominance
from app.services.prakriti_scoring import compute_prakriti
from datetime import datetime

router = APIRouter()


@router.post("/{session_id}/compute", response_model=PrakritiAssessmentResponse)
async def compute_prakriti_score(session_id: str, payload: PrakritiAssessmentCreate):
    """
    Compute Prakriti from 15 Charaka Samhita markers.

    Pure deterministic arithmetic — no LLM.
    Vata + Pitta + Kapha = 15 (sum always equals total markers)
    Percentage X = (X_points / 15) × 100
    """
    result = compute_prakriti(payload.answers)
    return PrakritiAssessmentResponse(
        vata_points=result["vata_points"],
        pitta_points=result["pitta_points"],
        kapha_points=result["kapha_points"],
        vata_percent=result["vata_percent"],
        pitta_percent=result["pitta_percent"],
        kapha_percent=result["kapha_percent"],
        dominance=DoshaDominance(result["dominance"]),
        computed_at=datetime.utcnow()
    )
