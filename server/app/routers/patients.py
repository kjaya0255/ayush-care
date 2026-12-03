"""
Patient management router
"""

from fastapi import APIRouter, HTTPException, status
from app.models.schemas import PatientRegistrationCreate
from typing import List

router = APIRouter()

@router.get("/")
async def list_patients():
    """List all patients (paginated in production)"""
    return {"patients": [], "total": 0}


@router.get("/{patient_id}")
async def get_patient(patient_id: str):
    """Get patient record by ID"""
    raise HTTPException(status_code=404, detail="Patient not found")
