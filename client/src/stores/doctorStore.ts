import { create } from 'zustand';
import type { QueueEntry, PatientSession } from '../types';

interface DoctorState {
  isAuthenticated: boolean;
  doctorName: string;
  doctorId: string;
  
  queue: QueueEntry[];
  selectedSession: PatientSession | null;
  isPolling: boolean;

  // Actions
  login: (name: string, id: string) => void;
  logout: () => void;
  setQueue: (queue: QueueEntry[]) => void;
  setSelectedSession: (session: PatientSession | null) => void;
  setPolling: (polling: boolean) => void;
  completeConsultation: (sessionId: string) => void;
}

export const useDoctorStore = create<DoctorState>((set) => ({
  isAuthenticated: false,
  doctorName: '',
  doctorId: '',
  
  queue: [],
  selectedSession: null,
  isPolling: false,

  login: (name, id) =>
    set({
      isAuthenticated: true,
      doctorName: name,
      doctorId: id,
    }),

  logout: () =>
    set({
      isAuthenticated: false,
      doctorName: '',
      doctorId: '',
      queue: [],
      selectedSession: null,
    }),

  setQueue: (queue) => set({ queue }),

  setSelectedSession: (session) => set({ selectedSession: session }),

  setPolling: (polling) => set({ isPolling: polling }),

  completeConsultation: (sessionId) =>
    set((state) => ({
      queue: state.queue.filter((e) => e.sessionId !== sessionId),
      selectedSession:
        state.selectedSession?.sessionId === sessionId ? null : state.selectedSession,
    })),
}));
