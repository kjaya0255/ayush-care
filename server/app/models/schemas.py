"""
Pydantic schemas for request/response validation
"""

from pydantic import BaseModel, Field, validator
from typing import Optional, List, Dict, Literal
from datetime import datetime
from enum import Enum


# ─── Enums ───────────────────────────────────────────────────────────────────

class Language(str, Enum):
    en = "en"
    hi = "hi"


class Department(str, Enum):
    ayush = "ayush"
    general = "general"


class Gender(str, Enum):
    male = "male"
    female = "female"
    other = "other"


class TriageLevel(str, Enum):
    routine = "routine"
    urgent = "urgent"
    emergency = "emergency"


class SessionStatus(str, Enum):
    intake = "intake"
    waiting = "waiting"
    in_consultation = "in_consultation"
    completed = "completed"
    emergency = "emergency"


# ─── Patient Registration ────────────────────────────────────────────────────

class PatientRegistrationCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=200)
    age: int = Field(..., ge=0, le=120)
    gender: Gender
    phone_last_four: Optional[str] = Field(None, regex=r'^\d{4}$')
    known_allergies: List[str] = Field(default_factory=list)
    chronic_conditions: List[str] = Field(default_factory=list)
    current_medications: List[str] = Field(default_factory=list)
    past_surgeries: List[str] = Field(default_factory=list)


# ─── Session ─────────────────────────────────────────────────────────────────

class SessionCreate(BaseModel):
    language: Language
    department: Department


class SessionUpdate(BaseModel):
    chief_complaint: Optional[str] = None
    chief_complaint_hindi: Optional[str] = None
    symptoms_answers: Optional[Dict[str, str]] = None
    consent_given: Optional[bool] = None


class SessionResponse(BaseModel):
    session_id: str
    token_number: str
    language: Language
    department: Department
    created_at: datetime
    status: SessionStatus
    triage: TriageLevel
    red_flag_triggered: bool
    consent_given: bool


# ─── Vitals ──────────────────────────────────────────────────────────────────

class VitalsCreate(BaseModel):
    session_id: str
    blood_pressure_systolic: Optional[int] = Field(None, ge=50, le=300)
    blood_pressure_diastolic: Optional[int] = Field(None, ge=30, le=200)
    heart_rate: Optional[int] = Field(None, ge=30, le=250)
    temperature: Optional[float] = Field(None, ge=30.0, le=45.0)
    oxygen_saturation: Optional[int] = Field(None, ge=50, le=100)
    weight: Optional[float] = Field(None, ge=1.0, le=500.0)
    height: Optional[float] = Field(None, ge=30.0, le=300.0)


# ─── Prakriti ────────────────────────────────────────────────────────────────

class DoshaDominance(str, Enum):
    Ekadoshaja_Vata = "Ekadoshaja_Vata"
    Ekadoshaja_Pitta = "Ekadoshaja_Pitta"
    Ekadoshaja_Kapha = "Ekadoshaja_Kapha"
    Dwandwaja_VataPitta = "Dwandwaja_VataPitta"
    Dwandwaja_VataKapha = "Dwandwaja_VataKapha"
    Dwandwaja_PittaKapha = "Dwandwaja_PittaKapha"
    Sama_Tridoshic = "Sama_Tridoshic"


class PrakritiAssessmentCreate(BaseModel):
    session_id: str
    answers: Dict[str, Literal["vata", "pitta", "kapha"]]

    @validator('answers')
    def validate_15_answers(cls, v):
        if len(v) != 15:
            raise ValueError('Prakriti assessment requires exactly 15 answers')
        return v


class PrakritiAssessmentResponse(BaseModel):
    vata_points: int
    pitta_points: int
    kapha_points: int
    vata_percent: int
    pitta_percent: int
    kapha_percent: int
    dominance: DoshaDominance
    computed_at: datetime


# ─── Documents & OCR ─────────────────────────────────────────────────────────

class DocumentType(str, Enum):
    prescription = "prescription"
    lab_report = "lab_report"
    discharge_summary = "discharge_summary"
    other = "other"


class DocumentUploadResponse(BaseModel):
    document_id: str
    session_id: str
    document_type: DocumentType
    uploaded_at: datetime
    extraction_status: Literal["pending", "processing", "completed", "failed"]


class ExtractedMedication(BaseModel):
    name: str
    strength: Optional[str] = None
    route: Optional[str] = None
    frequency: Optional[str] = None
    normalized: Optional[str] = None
    formulary_match: bool
    ocr_confidence: float
    cdss_alerts: List[str] = Field(default_factory=list)


class ExtractedLabValue(BaseModel):
    parameter: str
    value: str
    unit: Optional[str] = None
    reference_range: Optional[str] = None
    flagged: bool
    ocr_confidence: float


# ─── Queue ───────────────────────────────────────────────────────────────────

class QueueEntryResponse(BaseModel):
    position: int
    session_id: str
    token_number: str
    patient_name: str
    age: int
    gender: Gender
    chief_complaint: str
    department: Department
    triage: TriageLevel
    red_flag_triggered: bool
    waiting_minutes: int
    status: SessionStatus


# ─── FHIR ────────────────────────────────────────────────────────────────────

class FHIRBundleResponse(BaseModel):
    bundle_id: str
    session_id: str
    generated_at: datetime
    resource_count: int
    ndhm_compliant: bool
