import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDoctorStore } from '../../stores/doctorStore';
import KioskButton from '../../components/ui/KioskButton';
import {
  Clock, AlertTriangle, User, LogOut, RefreshCw,
  Stethoscope, Activity, ChevronRight
} from 'lucide-react';
import type { QueueEntry } from '../../types';

// Demo queue data
const DEMO_QUEUE: QueueEntry[] = [
  {
    position: 1,
    sessionId: 'SES-001',
    tokenNumber: 'TKN-007',
    patientName: 'Ramesh Kumar',
    age: 62,
    gender: 'male',
    chiefComplaint: 'Crushing chest pain radiating to left arm — RED FLAG',
    department: 'general',
    triage: 'emergency',
    redFlagTriggered: true,
    waitingMinutes: 2,
    status: 'waiting',
  },
  {
    position: 2,
    sessionId: 'SES-002',
    tokenNumber: 'TKN-004',
    patientName: 'Sunita Devi',
    age: 45,
    gender: 'female',
    chiefComplaint: 'Knee pain for 3 months, morning stiffness',
    department: 'ayush',
    triage: 'routine',
    redFlagTriggered: false,
    waitingMinutes: 18,
    status: 'waiting',
  },
  {
    position: 3,
    sessionId: 'SES-003',
    tokenNumber: 'TKN-011',
    patientName: 'Arvind Sharma',
    age: 38,
    gender: 'male',
    chiefComplaint: 'Productive cough with green sputum, low fever',
    department: 'general',
    triage: 'urgent',
    redFlagTriggered: false,
    waitingMinutes: 24,
    status: 'waiting',
  },
  {
    position: 4,
    sessionId: 'SES-004',
    tokenNumber: 'TKN-015',
    patientName: 'Priya Nair',
    age: 29,
    gender: 'female',
    chiefComplaint: 'Acidity, bloating after meals, difficulty swallowing',
    department: 'general',
    triage: 'urgent',
    redFlagTriggered: false,
    waitingMinutes: 31,
    status: 'waiting',
  },
  {
    position: 5,
    sessionId: 'SES-005',
    tokenNumber: 'TKN-019',
    patientName: 'Mohan Lal',
    age: 55,
    gender: 'male',
    chiefComplaint: 'Generalised skin rash with itching, 2 weeks',
    department: 'ayush',
    triage: 'routine',
    redFlagTriggered: false,
    waitingMinutes: 42,
    status: 'waiting',
  },
];

const triageColors = {
  emergency: 'bg-red-100 border-red-500 text-red-900',
  urgent: 'bg-amber-100 border-amber-500 text-amber-900',
  routine: 'bg-green-100 border-green-500 text-green-900',
};

const triageBadge = {
  emergency: 'bg-red-600 text-white animate-pulse',
  urgent: 'bg-amber-500 text-white',
  routine: 'bg-green-600 text-white',
};

const DoctorQueue: FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, doctorName, logout } = useDoctorStore();
  const [queue, setQueue] = useState<QueueEntry[]>(DEMO_QUEUE);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) navigate('/doctor/login');
  }, [isAuthenticated, navigate]);

  const refresh = () => {
    setLastUpdated(new Date());
  };

  const handleLogout = () => {
    logout();
    navigate('/doctor/login');
  };

  const emergencyCount = queue.filter((q) => q.triage === 'emergency').length;
  const urgentCount = queue.filter((q) => q.triage === 'urgent').length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b-4 border-blue-600 shadow-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Stethoscope className="w-10 h-10 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">OPD Queue Monitor</h1>
              <p className="text-gray-600">{doctorName} • AYUSH-Care MediKiosk</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Stats */}
            {emergencyCount > 0 && (
              <div className="bg-red-100 border-2 border-red-500 rounded-xl px-4 py-2 flex items-center gap-2 animate-pulse">
                <AlertTriangle className="w-5 h-5 text-red-700" />
                <span className="font-bold text-red-800">{emergencyCount} Emergency</span>
              </div>
            )}
            <div className="bg-amber-100 border-2 border-amber-400 rounded-xl px-4 py-2">
              <span className="font-semibold text-amber-800">{urgentCount} Urgent</span>
            </div>
            <div className="bg-green-100 border-2 border-green-400 rounded-xl px-4 py-2">
              <span className="font-semibold text-green-800">{queue.length} Total</span>
            </div>

            <button
              onClick={refresh}
              className="p-2 rounded-xl border-2 border-gray-200 hover:bg-gray-100"
              title="Refresh queue"
            >
              <RefreshCw className="w-6 h-6 text-gray-600" />
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Last updated */}
      <div className="bg-blue-50 border-b border-blue-100 px-6 py-2 flex items-center gap-2">
        <Activity className="w-4 h-4 text-blue-600 animate-pulse" />
        <span className="text-sm text-blue-700">
          Auto-polling active • Last updated: {lastUpdated.toLocaleTimeString()}
        </span>
      </div>

      {/* Queue list */}
      <main className="flex-1 container mx-auto px-6 py-6 max-w-5xl">
        <div className="space-y-4">
          {queue.map((entry) => (
            <div
              key={entry.sessionId}
              className={`rounded-2xl border-4 shadow-md transition-all hover:shadow-xl cursor-pointer ${triageColors[entry.triage]}`}
              onClick={() => navigate(`/doctor/review/${entry.sessionId}`)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  {/* Left — position + patient info */}
                  <div className="flex items-center gap-6">
                    <div className="text-5xl font-bold text-gray-400 w-14 text-center">
                      #{entry.position}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${triageBadge[entry.triage]}`}>
                          {entry.triage}
                        </span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {entry.tokenNumber}
                        </span>
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                          {entry.department === 'ayush' ? '🌿 AYUSH' : '🏥 General'}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{entry.patientName}</h3>
                      <p className="text-lg text-gray-700">
                        <User className="w-4 h-4 inline mr-1" />
                        {entry.age} yrs • {entry.gender}
                      </p>
                      <p className="text-lg mt-2 italic">
                        "{entry.chiefComplaint}"
                      </p>
                    </div>
                  </div>

                  {/* Right — wait time + action */}
                  <div className="text-right flex flex-col items-end gap-3">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-5 h-5" />
                      <span className="text-lg font-semibold">{entry.waitingMinutes} min wait</span>
                    </div>
                    <KioskButton
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/doctor/review/${entry.sessionId}`);
                      }}
                      icon={<ChevronRight className="w-5 h-5" />}
                      iconPosition="right"
                      variant={entry.triage === 'emergency' ? 'danger' : 'primary'}
                    >
                      {entry.triage === 'emergency' ? 'URGENT REVIEW' : 'Review Case'}
                    </KioskButton>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {queue.length === 0 && (
          <div className="text-center py-24">
            <Stethoscope className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <h2 className="text-3xl font-semibold text-gray-500">No patients in queue</h2>
            <p className="text-xl text-gray-400 mt-2">Queue will update automatically</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default DoctorQueue;
