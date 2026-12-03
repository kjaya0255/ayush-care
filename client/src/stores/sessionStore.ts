import { create } from 'zustand';
import type { PatientSession, Language, Department, PatientRegistration, Vitals, PrakritiAssessment, ScannedDocument } from '../types';

interface SessionState {
  session: PatientSession | null;
  
  // Actions
  createSession: (language: Language, department: Department) => void;
  updateRegistration: (reg: PatientRegistration) => void;
  setChiefComplaint: (complaint: string, complaintHi?: string) => void;
  updateSymptomAnswer: (questionId: string, answer: string) => void;
  updateVitals: (vitals: Vitals) => void;
  updatePrakriti: (prakriti: PrakritiAssessment) => void;
  addDocument: (doc: ScannedDocument) => void;
  giveConsent: () => void;
  triggerRedFlag: () => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  session: null,

  createSession: (language, department) => {
    const sessionId = `SES-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const tokenNumber = `TKN-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;
    
    set({
      session: {
        sessionId,
        tokenNumber,
        language,
        department,
        createdAt: new Date().toISOString(),
        status: 'intake',
        triage: 'routine',
        redFlagTriggered: false,
        consentGiven: false,
      },
    });
  },

  updateRegistration: (reg) =>
    set((state) => ({
      session: state.session
        ? {
            ...state.session,
            registration: reg,
          }
        : null,
    })),

  setChiefComplaint: (complaint, complaintHi) =>
    set((state) => ({
      session: state.session
        ? {
            ...state.session,
            chiefComplaint: complaint,
            chiefComplaintHindi: complaintHi,
          }
        : null,
    })),

  updateSymptomAnswer: (questionId, answer) =>
    set((state) => ({
      session: state.session
        ? {
            ...state.session,
            symptomsAnswers: {
              ...state.session.symptomsAnswers,
              [questionId]: answer,
            },
          }
        : null,
    })),

  updateVitals: (vitals) =>
    set((state) => ({
      session: state.session
        ? {
            ...state.session,
            vitals,
          }
        : null,
    })),

  updatePrakriti: (prakriti) =>
    set((state) => ({
      session: state.session
        ? {
            ...state.session,
            prakriti,
          }
        : null,
    })),

  addDocument: (doc) =>
    set((state) => ({
      session: state.session
        ? {
            ...state.session,
            documents: [...(state.session.documents || []), doc],
          }
        : null,
    })),

  giveConsent: () =>
    set((state) => ({
      session: state.session
        ? {
            ...state.session,
            consentGiven: true,
            consentTimestamp: new Date().toISOString(),
          }
        : null,
    })),

  triggerRedFlag: () =>
    set((state) => ({
      session: state.session
        ? {
            ...state.session,
            redFlagTriggered: true,
            triage: 'emergency',
            status: 'emergency',
          }
        : null,
    })),

  clearSession: () => set({ session: null }),
}));
