import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

// Patient Kiosk Flow
import LanguageSelection from './pages/patient/LanguageSelection';
import DepartmentSelection from './pages/patient/DepartmentSelection';
import PatientRegistration from './pages/patient/PatientRegistration';
import ConsentScreen from './pages/patient/ConsentScreen';
import ChiefComplaintScreen from './pages/patient/ChiefComplaintScreen';
import ClinicalQuestionnaire from './pages/patient/ClinicalQuestionnaire';
import VitalsCapture from './pages/patient/VitalsCapture';
import PrakritiAssessment from './pages/patient/PrakritiAssessment';
import DocumentScanner from './pages/patient/DocumentScanner';
import TokenIssuance from './pages/patient/TokenIssuance';
import KioskIdle from './pages/patient/KioskIdle';

// Physician Review Station
import DoctorLogin from './pages/physician/DoctorLogin';
import DoctorQueue from './pages/physician/DoctorQueue';
import CaseReview from './pages/physician/CaseReview';

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* ─── Patient Kiosk Terminal ───────────────────────────────── */}
        <Route path="/kiosk" element={<KioskIdle />} />
        <Route path="/kiosk/language" element={<LanguageSelection />} />
        <Route path="/kiosk/department" element={<DepartmentSelection />} />
        <Route path="/kiosk/registration" element={<PatientRegistration />} />
        <Route path="/kiosk/consent" element={<ConsentScreen />} />
        <Route path="/kiosk/chief-complaint" element={<ChiefComplaintScreen />} />
        <Route path="/kiosk/questionnaire" element={<ClinicalQuestionnaire />} />
        <Route path="/kiosk/vitals" element={<VitalsCapture />} />
        <Route path="/kiosk/prakriti" element={<PrakritiAssessment />} />
        <Route path="/kiosk/documents" element={<DocumentScanner />} />
        <Route path="/kiosk/token" element={<TokenIssuance />} />

        {/* ─── Physician Review Station ─────────────────────────────── */}
        <Route path="/doctor" element={<Navigate to="/doctor/login" replace />} />
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="/doctor/queue" element={<DoctorQueue />} />
        <Route path="/doctor/review/:sessionId" element={<CaseReview />} />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/kiosk" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
