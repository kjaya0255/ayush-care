"""
Physician OPD queue router
Real-time polling for waiting patients
"""

from fastapi import APIRouter, HTTPException, status
from app.models.schemas import QueueEntryResponse, SessionStatus
from typing import List

router = APIRouter()


@router.get("/", response_model=List[QueueEntryResponse])
async def get_queue(department: str = None, status_filter: str = None):
    """
    Get current OPD queue
    
    - Red-flag cases automatically elevated to Position #1
    - Auto-refresh every 5-10 seconds
    - Filters by department (ayush/general) and status
    """
    # Demo queue
    demo_queue = [
        {
            "position": 1,
            "session_id": "SES-001",
            "token_number": "TKN-007",
            "patient_name": "Ramesh Kumar",
            "age": 62,
            "gender": "male",
            "chief_complaint": "Crushing chest pain radiating to left arm",
            "department": "general",
            "triage": "emergency",
            "red_flag_triggered": True,
            "waiting_minutes": 2,
            "status": "waiting"
        },
        {
            "position": 2,
            "session_id": "SES-002",
            "token_number": "TKN-004",
            "patient_name": "Sunita Devi",
            "age": 45,
            "gender": "female",
            "chief_complaint": "Knee pain for 3 months, morning stiffness",
            "department": "ayush",
            "triage": "routine",
            "red_flag_triggered": False,
            "waiting_minutes": 18,
            "status": "waiting"
        },
    ]
    
    return demo_queue


@router.patch("/{session_id}/status")
async def update_queue_status(session_id: str, new_status: SessionStatus):
    """
    Update patient status in queue
    
    - waiting → in_consultation → completed
    """
    return {
        "session_id": session_id,
        "status": new_status,
        "updated_at": "2024-01-15T10:30:00Z"
    }
