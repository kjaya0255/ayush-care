import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskHeader from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { StepIndicator } from './LanguageSelection';

const ClinicalQuestionnaire: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const language = session?.language || 'en';

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex flex-col">
      <KioskHeader
        title="Clinical Questionnaire"
        titleHi="नैदानिक प्रश्नावली"
        language={language}
      />
      <StepIndicator current={6} total={10} />

      <main className="flex-1 container mx-auto px-8 py-10 max-w-4xl">
        <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">
          {language === 'hi'
            ? 'आपकी शिकायत के आधार पर प्रश्न (डेमो)'
            : 'Disease-Based Questions (Demo)'}
        </h2>

        <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 mb-6">
          <p className="text-xl text-gray-700 mb-4">
            {language === 'hi'
              ? 'यहाँ 35 SOCRATES-आधारित प्रश्न प्रदर्शित होंगे:'
              : 'Here 35 SOCRATES-based questions would be displayed:'}
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-gray-600">
            <li>Joint Pain (9 questions)</li>
            <li>Digestive/Acidity (9 questions)</li>
            <li>Respiratory/Cough (10 questions)</li>
            <li>Skin/Dermatology (7 questions)</li>
          </ul>
        </div>

        <div className="mt-10 flex gap-6">
          <KioskButton variant="secondary" size="lg" onClick={() => navigate(-1)} className="flex-1">
            {language === 'hi' ? '← वापस' : '← Back'}
          </KioskButton>
          <KioskButton size="lg" onClick={() => navigate('/kiosk/vitals')} className="flex-1">
            {language === 'hi' ? 'आगे बढ़ें →' : 'Continue →'}
          </KioskButton>
        </div>
      </main>
    </div>
  );
};

export default ClinicalQuestionnaire;
