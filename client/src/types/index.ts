// ─── Core Clinical Types ─────────────────────────────────────────────────────

export type Language = 'en' | 'hi';
export type Department = 'ayush' | 'general';
export type TriageLevel = 'routine' | 'urgent' | 'emergency';

// ─── Patient Session ─────────────────────────────────────────────────────────

export interface PatientSession {
  sessionId: string;
  tokenNumber: string;
  language: Language;
  department: Department;
  createdAt: string;
  status: 'intake' | 'waiting' | 'in_consultation' | 'completed' | 'emergency';
  triage: TriageLevel;
  redFlagTriggered: boolean;
  consentGiven: boolean;
  consentTimestamp?: string;

  // Registration
  registration?: PatientRegistration;

  // Clinical Data
  chiefComplaint?: string;
  chiefComplaintHindi?: string;
  symptomsAnswers?: Record<string, string>;
  vitals?: Vitals;
  prakriti?: PrakritiAssessment;

  // OCR Documents
  documents?: ScannedDocument[];

  // FHIR Bundle
  fhirBundle?: FHIRBundle;
}

export interface PatientRegistration {
  fullName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  phoneLastFour: string;
  aadhaarHash?: string;         // salted SHA-256 of 4-digit fragment
  knownAllergies: string[];
  chronicConditions: string[];
  currentMedications: string[];
  pastSurgeries: string[];
}

export interface Vitals {
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  heartRate?: number;
  temperature?: number;
  oxygenSaturation?: number;
  weight?: number;
  height?: number;
  bmi?: number;
  capturedAt: string;
}

// ─── Prakriti / Ayurvedic Constitution ───────────────────────────────────────

export type DoshaDominance =
  | 'Ekadoshaja_Vata'
  | 'Ekadoshaja_Pitta'
  | 'Ekadoshaja_Kapha'
  | 'Dwandwaja_VataPitta'
  | 'Dwandwaja_VataKapha'
  | 'Dwandwaja_PittaKapha'
  | 'Sama_Tridoshic';

export interface PrakritiAssessment {
  vataPoints: number;
  pittaPoints: number;
  kaphaPoints: number;
  vataPercent: number;
  pittaPercent: number;
  kaphaPercent: number;
  dominance: DoshaDominance;
  answers: Record<string, 'vata' | 'pitta' | 'kapha'>;
  computedAt: string;
}

// ─── Question Sets ────────────────────────────────────────────────────────────

export type QuestionType = 'single_choice' | 'multi_choice' | 'text' | 'scale';

export interface QuestionOption {
  value: string;
  label: string;
  labelHi: string;
  redFlag?: boolean;
  doshaMaps?: 'vata' | 'pitta' | 'kapha';
}

export interface ClinicalQuestion {
  id: string;
  text: string;
  textHi: string;
  type: QuestionType;
  options?: QuestionOption[];
  required: boolean;
  socratesField?: 'site' | 'onset' | 'character' | 'radiation' | 'associations' | 'timing' | 'exacerbating' | 'severity';
}

export interface QuestionSet {
  id: string;
  condition: string;
  conditionHi: string;
  questions: ClinicalQuestion[];
}

// ─── OCR & Documents ─────────────────────────────────────────────────────────

export type DocumentType = 'prescription' | 'lab_report' | 'discharge_summary' | 'other';
export type ExtractionStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'mismatch';

export interface ExtractedMedication {
  name: string;
  strength?: string;
  route?: string;
  frequency?: string;
  normalized?: string;
  formularyMatch: boolean;
  cdssAlerts: CDSSAlert[];
  ocrConfidence: number;
  provenance: 'llm' | 'ocr' | 'cross_verified';
}

export interface ExtractedLabValue {
  parameter: string;
  value: string;
  unit?: string;
  referenceRange?: string;
  flagged: boolean;
  ocrConfidence: number;
  mismatch: boolean;
}

export interface ScannedDocument {
  documentId: string;
  documentType: DocumentType;
  capturedAt: string;
  extractionStatus: ExtractionStatus;
  medications: ExtractedMedication[];
  labValues: ExtractedLabValue[];
  rawText: string;
  imageVaultKey?: string; // Fernet key reference — purged on review
}

// ─── CDSS Alerts ─────────────────────────────────────────────────────────────

export type AlertSeverity = 'info' | 'warning' | 'danger' | 'critical';
export type AlertType =
  | 'drug_allergy'
  | 'herb_drug_interaction'
  | 'duplicate_nsaid'
  | 'renal_risk'
  | 'red_flag';

export interface CDSSAlert {
  alertId: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  messageHi?: string;
  affectedItems: string[];
  requiresAcknowledgement: boolean;
}

// ─── FHIR R4 ─────────────────────────────────────────────────────────────────

export interface FHIRBundle {
  resourceType: 'Bundle';
  id: string;
  type: 'collection';
  timestamp: string;
  entry: FHIREntry[];
  meta: {
    profile: string[];
    source: string;
  };
}

export interface FHIREntry {
  fullUrl: string;
  resource: FHIRResource;
}

export type FHIRResource =
  | FHIRPatient
  | FHIREncounter
  | FHIRCondition
  | FHIRObservation
  | FHIRMedicationStatement;

export interface FHIRPatient {
  resourceType: 'Patient';
  id: string;
  identifier: { system: string; value: string }[];
  name: { family: string; given: string[] }[];
  gender: string;
  birthDate?: string;
}

export interface FHIREncounter {
  resourceType: 'Encounter';
  id: string;
  status: string;
  class: { code: string; display: string };
  subject: { reference: string };
  period: { start: string };
}

export interface FHIRCondition {
  resourceType: 'Condition';
  id: string;
  code: { text: string };
  subject: { reference: string };
  encounter: { reference: string };
  recordedDate: string;
}

export interface FHIRObservation {
  resourceType: 'Observation';
  id: string;
  status: string;
  code: { text: string };
  subject: { reference: string };
  valueQuantity?: { value: number; unit: string };
  valueString?: string;
}

export interface FHIRMedicationStatement {
  resourceType: 'MedicationStatement';
  id: string;
  status: string;
  medicationCodeableConcept: { text: string };
  subject: { reference: string };
  dosage?: { text: string }[];
}

// ─── Physician Queue ──────────────────────────────────────────────────────────

export interface QueueEntry {
  position: number;
  sessionId: string;
  tokenNumber: string;
  patientName: string;
  age: number;
  gender: string;
  chiefComplaint: string;
  department: Department;
  triage: TriageLevel;
  redFlagTriggered: boolean;
  waitingMinutes: number;
  status: 'waiting' | 'in_consultation' | 'completed';
}

// ─── Provenance Badges ────────────────────────────────────────────────────────

export type ProvenanceSource =
  | 'patient_reported'
  | 'document_extracted'
  | 'ocr_verified'
  | 'llm_inferred'
  | 'physician_entered'
  | 'system_calculated';

export interface ProvenanceBadge {
  source: ProvenanceSource;
  label: string;
  color: string;
  bgColor: string;
}

// ─── Offline Sync ─────────────────────────────────────────────────────────────

export type SyncStatus = 'pending' | 'syncing' | 'synced' | 'failed';

export interface OfflineSyncRecord {
  id: string;
  sessionId: string;
  payload: unknown;
  createdAt: string;
  syncStatus: SyncStatus;
  retryCount: number;
  lastAttempt?: string;
}
