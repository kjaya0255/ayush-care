import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskHeader from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { StepIndicator } from './LanguageSelection';
import { Leaf, Stethoscope } from 'lucide-react';
import type { Department } from '../../types';

const DepartmentSelection: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const createSession = useSessionStore((s) => s.createSession);

  const language = session?.language || 'en';

  const handleDepartmentSelect = (dept: Department) => {
    if (session) {
      createSession(session.language, dept);
    }
    navigate('/kiosk/registration');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
      <KioskHeader
        title="Select Department"
        titleHi="विभाग चुनें"
        language={language}
      />

      <StepIndicator current={2} total={10} />

      <main className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-semibold text-gray-900">
            {language === 'hi' ? 'आप किस विभाग के लिए आना चाहते हैं?' : 'Which department would you like to visit?'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
          {/* AYUSH Department */}
          <button
            onClick={() => handleDepartmentSelect('ayush')}
            className="group bg-gradient-to-br from-green-50 to-green-100 rounded-3xl border-4 border-green-300 hover:border-green-500 shadow-xl hover:shadow-2xl transition-all duration-200 p-12 active:scale-95 focus-visible:outline-4 focus-visible:outline-orange-400"
          >
            <Leaf className="w-24 h-24 mx-auto mb-6 text-green-600" />
            <h3 className="text-3xl font-bold text-gray-900 mb-3">
              {language === 'hi' ? 'आयुर्वेद विभाग' : 'AYUSH Department'}
            </h3>
            <p className="text-xl text-gray-700">
              {language === 'hi' 
                ? 'आयुर्वेद, योग, यूनानी, सिद्ध, होम्योपैथी' 
                : 'Ayurveda, Yoga, Unani, Siddha, Homeopathy'}
            </p>
            <p className="text-lg text-gray-600 mt-4">
              {language === 'hi' ? 'प्राकृति आकलन सहित' : 'Includes Prakriti Assessment'}
            </p>
          </button>

          {/* General Medicine */}
          <button
            onClick={() => handleDepartmentSelect('general')}
            className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl border-4 border-blue-300 hover:border-blue-500 shadow-xl hover:shadow-2xl transition-all duration-200 p-12 active:scale-95 focus-visible:outline-4 focus-visible:outline-orange-400"
          >
            <Stethoscope className="w-24 h-24 mx-auto mb-6 text-blue-600" />
            <h3 className="text-3xl font-bold text-gray-900 mb-3">
              {language === 'hi' ? 'सामान्य चिकित्सा' : 'General Medicine'}
            </h3>
            <p className="text-xl text-gray-700">
              {language === 'hi' 
                ? 'अलोपैथिक आउटपेशेंट विभाग' 
                : 'Allopathic Outpatient Department'}
            </p>
            <p className="text-lg text-gray-600 mt-4">
              {language === 'hi' ? 'रोग-आधारित प्रश्नावली' : 'Disease-based Questionnaire'}
            </p>
          </button>
        </div>
      </main>
    </div>
  );
};

export default DepartmentSelection;
