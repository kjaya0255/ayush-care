"""
Session management router
Handles patient session creation, updates, and retrieval
"""

from fastapi import APIRouter, HTTPException, status
from app.models.schemas import (
    SessionCreate,
    SessionUpdate,
    SessionResponse,
    PatientRegistrationCreate
)
from typing import Optional
import uuid
from datetime import datetime

router = APIRouter()

# In-memory store for demo (replace with database in production)
sessions_db = {}


@router.post("/create", response_model=SessionResponse, status_code=status.HTTP_201_CREATED)
async def create_session(session_data: SessionCreate):
    """
    Create a new patient session
    
    - Generates unique session ID and token number
    - Initializes session state
    - Returns session details
    """
    session_id = f"SES-{uuid.uuid4().hex[:8].upper()}"
    token_number = f"TKN-{uuid.uuid4().hex[:3].upper()}"
    
    session = {
        "session_id": session_id,
        "token_number": token_number,
        "language": session_data.language,
        "department": session_data.department,
        "created_at": datetime.utcnow(),
        "status": "intake",
        "triage": "routine",
        "red_flag_triggered": False,
        "consent_given": False,
        "registration": None,
        "chief_complaint": None,
        "vitals": None,
        "prakriti": None,
    }
    
    sessions_db[session_id] = session
    
    return SessionResponse(**session)


@router.get("/{session_id}", response_model=SessionResponse)
async def get_session(session_id: str):
    """Get session details by ID"""
    if session_id not in sessions_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Session {session_id} not found"
        )
    
    return SessionResponse(**sessions_db[session_id])


@router.patch("/{session_id}", response_model=SessionResponse)
async def update_session(session_id: str, updates: SessionUpdate):
    """Update session with chief complaint, consent, etc."""
    if session_id not in sessions_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Session {session_id} not found"
        )
    
    session = sessions_db[session_id]
    
    if updates.chief_complaint:
        session["chief_complaint"] = updates.chief_complaint
    if updates.chief_complaint_hindi:
        session["chief_complaint_hindi"] = updates.chief_complaint_hindi
    if updates.symptoms_answers:
        session["symptoms_answers"] = updates.symptoms_answers
    if updates.consent_given is not None:
        session["consent_given"] = updates.consent_given
        session["consent_timestamp"] = datetime.utcnow()
    
    return SessionResponse(**session)


@router.post("/{session_id}/registration")
async def add_registration(session_id: str, registration: PatientRegistrationCreate):
    """Add patient registration details to session"""
    if session_id not in sessions_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Session {session_id} not found"
        )
    
    sessions_db[session_id]["registration"] = registration.dict()
    
    return {"message": "Registration added successfully", "session_id": session_id}


@router.post("/{session_id}/red-flag")
async def trigger_red_flag(session_id: str):
    """
    Trigger red flag for emergency symptoms
    
    - Elevates triage to emergency
    - Changes status to emergency
    - Moves patient to position #1 in queue
    """
    if session_id not in sessions_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Session {session_id} not found"
        )
    
    session = sessions_db[session_id]
    session["red_flag_triggered"] = True
    session["triage"] = "emergency"
    session["status"] = "emergency"
    session["red_flag_timestamp"] = datetime.utcnow()
    
    return {
        "message": "Red flag triggered - elevated to emergency",
        "session_id": session_id,
        "token_number": session["token_number"]
    }


@router.delete("/{session_id}")
async def clear_session(session_id: str):
    """
    Clear session data (60s auto-wipe after token issuance)
    DPDP Act 2023 compliance
    """
    if session_id in sessions_db:
        del sessions_db[session_id]
        return {"message": f"Session {session_id} cleared"}
    
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Session {session_id} not found"
    )
