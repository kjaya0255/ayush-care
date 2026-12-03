"""
Vitals capture router
"""

from fastapi import APIRouter, HTTPException, status
from app.models.schemas import VitalsCreate
from datetime import datetime

router = APIRouter()

@router.post("/{session_id}")
async def capture_vitals(session_id: str, vitals: VitalsCreate):
    """Record patient vitals for a session"""
    bmi = None
    if vitals.weight and vitals.height:
        height_m = vitals.height / 100
        bmi = round(vitals.weight / (height_m ** 2), 1)

    return {
        "session_id": session_id,
        "vitals_captured": True,
        "bmi": bmi,
        "captured_at": datetime.utcnow()
    }
