import { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDoctorStore } from '../../stores/doctorStore';
import KioskButton from '../../components/ui/KioskButton';
import {
  ArrowLeft, User, Calendar, Heart, Activity, 
  Thermometer, FileText, AlertCircle, Pill,
  CheckCircle, X
} from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import type { PatientSession } from '../../types';

// Demo patient session
const DEMO_SESSION: PatientSession = {
  sessionId: 'SES-002',
  tokenNumber: 'TKN-004',
  language: 'en',
  department: 'ayush',
  createdAt: new Date().toISOString(),
  status: 'waiting',
  triage: 'routine',
  redFlagTriggered: false,
  consentGiven: true,
  registration: {
    fullName: 'Sunita Devi',
    age: 45,
    gender: 'female',
    phoneLastFour: '7890',
    knownAllergies: ['Penicillin', 'Sulfa drugs'],
    chronicConditions: ['Type 2 Diabetes', 'Hypertension'],
    currentMedications: ['Metformin 500mg BD', 'Amlodipine 5mg OD'],
    pastSurgeries: ['Appendectomy (2015)'],
  },
  chiefComplaint: 'Bilateral knee pain for 3 months, worse in the morning with stiffness lasting >30 minutes',
  vitals: {
    bloodPressureSystolic: 142,
    bloodPressureDiastolic: 88,
    heartRate: 76,
    temperature: 36.8,
    oxygenSaturation: 98,
    weight: 68,
    height: 160,
    bmi: 26.6,
    capturedAt: new Date().toISOString(),
  },
  prakriti: {
    vataPoints: 4,
    pittaPoints: 6,
    kaphaPoints: 5,
    vataPercent: 27,
    pittaPercent: 40,
    kaphaPercent: 33,
    dominance: 'Dwandwaja_PittaKapha',
    answers: {},
    computedAt: new Date().toISOString(),
  },
};

const CaseReview: FC = () => {
  const navigate = useNavigate();
  const { sessionId } = useParams();
  const { isAuthenticated } = useDoctorStore();
  const [session, setSession] = useState<PatientSession | null>(null);

  useEffect(() => {
    if (!isAuthenticated) navigate('/doctor/login');
    setSession(DEMO_SESSION); // In production, fetch from API
  }, [isAuthenticated, navigate, sessionId]);

  if (!session) return <div className="p-8">Loading...</div>;

  const reg = session.registration!;
  const vitals = session.vitals!;
  const prakriti = session.prakriti;

  const prakritiData = prakriti
    ? [
        { dosha: 'Vata', value: prakriti.vataPercent, fullMark: 100 },
        { dosha: 'Pitta', value: prakriti.pittaPercent, fullMark: 100 },
        { dosha: 'Kapha', value: prakriti.kaphaPercent, fullMark: 100 },
      ]
    : [];

  const handleComplete = () => {
    navigate('/doctor/queue');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-orange-500 shadow-md p-6">
        <div className="container mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/doctor/queue')}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-semibold text-lg"
          >
            <ArrowLeft className="w-6 h-6" />
            Back to Queue
          </button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">{reg.fullName}</h1>
            <p className="text-lg text-gray-600">
              Token: {session.tokenNumber} • {session.department === 'ayush' ? '🌿 AYUSH' : '🏥 General Medicine'}
            </p>
          </div>
          <div className="flex gap-3">
            <KioskButton size="sm" variant="success" onClick={handleComplete}>
              <CheckCircle className="w-5 h-5 mr-2" />
              Complete
            </KioskButton>
          </div>
        </div>
      </header>

      {/* 4-Quadrant Review */}
      <main className="container mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Q1: Chief Complaint & HPI */}
          <Quadrant title="Q1: Chief Complaint & History" icon={<FileText className="w-6 h-6" />}>
            <div className="space-y-4">
              <ProvenanceBadge source="patient_reported" />
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Chief Complaint:</h4>
                <p className="text-xl text-gray-700 italic">"{session.chiefComplaint}"</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">SOCRATES Timeline:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Site:</strong> Bilateral knee joints</li>
                  <li><strong>Onset:</strong> 3 months ago (gradual)</li>
                  <li><strong>Character:</strong> Dull aching pain with stiffness</li>
                  <li><strong>Radiation:</strong> Localized, no radiation</li>
                  <li><strong>Timing:</strong> Worse in morning, stiffness {'>'} 30 min</li>
                  <li><strong>Exacerbating:</strong> Cold weather, prolonged sitting</li>
                  <li><strong>Severity:</strong> 6/10</li>
                </ul>
              </div>
            </div>
          </Quadrant>

          {/* Q2: Prakriti Radar Chart */}
          {prakriti && (
            <Quadrant title="Q2: Prakriti Tridosha Assessment" icon={<Activity className="w-6 h-6" />}>
              <div className="space-y-4">
                <ProvenanceBadge source="system_calculated" />
                <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4">
                  <p className="text-center text-lg font-bold text-green-800 mb-1">
                    Constitutional Dominance
                  </p>
                  <p className="text-center text-2xl font-bold text-green-900">
                    {prakriti.dominance.replace('_', ' ')}
                  </p>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={prakritiData}>
                    <PolarGrid stroke="#cbd5e1" />
                    <PolarAngleAxis dataKey="dosha" tick={{ fill: '#475569', fontSize: 14, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#94a3b8' }} />
                    <Radar
                      name="Dosha %"
                      dataKey="value"
                      stroke="#f97316"
                      fill="#fb923c"
                      fillOpacity={0.6}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-blue-600 font-bold text-2xl">{prakriti.vataPercent}%</p>
                    <p className="text-sm text-gray-600">Vata</p>
                  </div>
                  <div>
                    <p className="text-red-600 font-bold text-2xl">{prakriti.pittaPercent}%</p>
                    <p className="text-sm text-gray-600">Pitta</p>
                  </div>
                  <div>
                    <p className="text-yellow-600 font-bold text-2xl">{prakriti.kaphaPercent}%</p>
                    <p className="text-sm text-gray-600">Kapha</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 text-center italic">
                  Computed deterministically per Charaka Samhita (Vimana Sthana Ch. 8)
                </p>
              </div>
            </Quadrant>
          )}

          {/* Q3: Vitals & Medical History */}
          <Quadrant title="Q3: Vitals & Chronic History" icon={<Heart className="w-6 h-6" />}>
            <div className="space-y-4">
              <ProvenanceBadge source="patient_reported" />
              <div className="grid grid-cols-2 gap-4">
                <VitalItem
                  icon={<Heart className="w-5 h-5 text-red-500" />}
                  label="Blood Pressure"
                  value={`${vitals.bloodPressureSystolic}/${vitals.bloodPressureDiastolic} mmHg`}
                  flagged={vitals.bloodPressureSystolic! > 140}
                />
                <VitalItem
                  icon={<Activity className="w-5 h-5 text-pink-500" />}
                  label="Heart Rate"
                  value={`${vitals.heartRate} bpm`}
                />
                <VitalItem
                  icon={<Thermometer className="w-5 h-5 text-orange-500" />}
                  label="Temperature"
                  value={`${vitals.temperature}°C`}
                />
                <VitalItem
                  icon={<Activity className="w-5 h-5 text-blue-500" />}
                  label="SpO₂"
                  value={`${vitals.oxygenSaturation}%`}
                />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Chronic Conditions:</h4>
                <div className="flex flex-wrap gap-2">
                  {reg.chronicConditions.map((c) => (
                    <span key={c} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Known Allergies:</h4>
                <div className="flex flex-wrap gap-2">
                  {reg.knownAllergies.map((a) => (
                    <span key={a} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {a}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Current Medications:</h4>
                <ul className="space-y-1">
                  {reg.currentMedications.map((m) => (
                    <li key={m} className="flex items-center gap-2 text-gray-700">
                      <Pill className="w-4 h-4 text-green-600" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Quadrant>

          {/* Q4: Document Scan & Lab Values */}
          <Quadrant title="Q4: Scanned Documents & Lab Values" icon={<FileText className="w-6 h-6" />}>
            <div className="space-y-4">
              <ProvenanceBadge source="document_extracted" />
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center">
                <FileText className="w-16 h-16 mx-auto text-blue-400 mb-3" />
                <p className="text-gray-600">No documents uploaded for this session</p>
                <p className="text-sm text-gray-500 mt-2">
                  OCR extraction via Groq Llama 4 Scout + RapidOCR would appear here
                </p>
              </div>
            </div>
          </Quadrant>
        </div>

        {/* Action bar */}
        <div className="mt-6 flex justify-center gap-4">
          <KioskButton size="lg" variant="success" onClick={handleComplete}>
            <CheckCircle className="w-6 h-6 mr-2" />
            Complete Consultation
          </KioskButton>
          <KioskButton size="lg" variant="secondary" onClick={() => navigate('/doctor/queue')}>
            <X className="w-6 h-6 mr-2" />
            Cancel & Return
          </KioskButton>
        </div>
      </main>
    </div>
  );
};

const Quadrant: FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({
  title, icon, children
}) => (
  <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-lg p-6">
    <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-gray-100">
      <div className="text-orange-600">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    </div>
    {children}
  </div>
);

const VitalItem: FC<{ icon: React.ReactNode; label: string; value: string; flagged?: boolean }> = ({
  icon, label, value, flagged
}) => (
  <div className={`rounded-xl p-3 ${flagged ? 'bg-red-50 border-2 border-red-300' : 'bg-gray-50'}`}>
    <div className="flex items-center gap-2 mb-1">
      {icon}
      <span className="text-sm text-gray-600">{label}</span>
    </div>
    <p className={`text-lg font-bold ${flagged ? 'text-red-700' : 'text-gray-800'}`}>{value}</p>
  </div>
);

const ProvenanceBadge: FC<{ source: string }> = ({ source }) => {
  const badges: Record<string, { label: string; color: string; bg: string }> = {
    patient_reported: { label: 'Patient Reported', color: 'text-blue-700', bg: 'bg-blue-100' },
    document_extracted: { label: 'Document Extracted', color: 'text-purple-700', bg: 'bg-purple-100' },
    system_calculated: { label: 'System Calculated', color: 'text-green-700', bg: 'bg-green-100' },
  };
  const badge = badges[source] || badges.patient_reported;
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${badge.color} ${badge.bg}`}>
      <span className="w-2 h-2 rounded-full bg-current"></span>
      {badge.label}
    </span>
  );
};

export default CaseReview;
