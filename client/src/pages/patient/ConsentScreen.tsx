import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskHeader from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { StepIndicator } from './LanguageSelection';
import { Shield, Volume2, CheckCircle } from 'lucide-react';

const ConsentScreen: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const giveConsent = useSessionStore((s) => s.giveConsent);
  const [acknowledged, setAcknowledged] = useState(false);

  const language = session?.language || 'en';
  const t = (en: string, hi: string) => language === 'hi' ? hi : en;

  const handleConsent = () => {
    if (!acknowledged) return;
    giveConsent();
    navigate('/kiosk/chief-complaint');
  };

  const speakConsent = () => {
    if ('speechSynthesis' in window) {
      const text =
        language === 'hi'
          ? 'आपकी जानकारी केवल चिकित्सा उपयोग के लिए है। डेटा DPDP Act 2023 के अंतर्गत सुरक्षित है।'
          : 'Your information is used solely for medical intake. Data is protected under DPDP Act 2023.';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      <KioskHeader
        title="Patient Consent"
        titleHi="रोगी सहमति"
        language={language}
      />
      <StepIndicator current={4} total={10} />

      <main className="flex-1 container mx-auto px-8 py-10 max-w-3xl">
        <div className="bg-white rounded-3xl border-4 border-blue-200 shadow-xl p-10 space-y-8">
          <div className="flex items-center gap-4">
            <Shield className="w-16 h-16 text-blue-600 flex-shrink-0" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                {t('Privacy & Consent', 'गोपनीयता एवं सहमति')}
              </h2>
              <p className="text-xl text-gray-600 mt-1">
                {t('DPDP Act 2023 Compliant', 'DPDP अधिनियम 2023 अनुपालित')}
              </p>
            </div>
          </div>

          <button
            onClick={speakConsent}
            className="flex items-center gap-3 text-blue-600 text-xl font-semibold hover:text-blue-700"
          >
            <Volume2 className="w-7 h-7" />
            {t('Listen to consent (Audio)', 'सहमति सुनें (ऑडियो)')}
          </button>

          <div className="space-y-5 text-xl text-gray-700">
            <ConsentPoint
              text={t(
                'Your health information will be used ONLY for clinical intake at this OPD visit.',
                'आपकी स्वास्थ्य जानकारी केवल इस OPD विजिट के लिए उपयोग की जाएगी।'
              )}
            />
            <ConsentPoint
              text={t(
                'No personal identifiers are stored — only anonymized clinical data.',
                'कोई व्यक्तिगत पहचानकर्ता संग्रहीत नहीं किया जाता — केवल अनाम नैदानिक डेटा।'
              )}
            />
            <ConsentPoint
              text={t(
                'Aadhaar digits (if entered) are hashed and never stored in plain text.',
                'आधार अंक (यदि दर्ज किए) हैश किए जाते हैं, कभी सादे पाठ में संग्रहीत नहीं।'
              )}
            />
            <ConsentPoint
              text={t(
                'Scanned document images are encrypted and auto-purged after physician review.',
                'स्कैन की गई छवियां एन्क्रिप्ट हैं और चिकित्सक समीक्षा के बाद स्वतः मिट जाती हैं।'
              )}
            />
            <ConsentPoint
              text={t(
                'Session data is cleared from this terminal 60 seconds after token issuance.',
                'टोकन जारी होने के 60 सेकंड बाद सत्र डेटा टर्मिनल से साफ हो जाता है।'
              )}
            />
          </div>

          <label className="flex items-center gap-5 cursor-pointer p-4 rounded-xl border-2 border-orange-200 hover:bg-orange-50 transition-colors">
            <input
              type="checkbox"
              checked={acknowledged}
              onChange={(e) => setAcknowledged(e.target.checked)}
              className="w-8 h-8 accent-orange-500"
            />
            <span className="text-2xl font-semibold text-gray-800">
              {t(
                'I understand and give my consent to proceed.',
                'मैं समझता/समझती हूं और आगे बढ़ने की सहमति देता/देती हूं।'
              )}
            </span>
          </label>
        </div>

        <div className="mt-10 flex gap-6">
          <KioskButton variant="secondary" size="lg" onClick={() => navigate(-1)} className="flex-1">
            {t('← Back', '← वापस')}
          </KioskButton>
          <KioskButton
            size="lg"
            onClick={handleConsent}
            disabled={!acknowledged}
            className="flex-1"
            icon={<CheckCircle className="w-7 h-7" />}
          >
            {t('I Consent & Continue', 'सहमति दें और जारी रखें')}
          </KioskButton>
        </div>
      </main>
    </div>
  );
};

const ConsentPoint: FC<{ text: string }> = ({ text }) => (
  <div className="flex items-start gap-4">
    <span className="text-green-600 mt-1 flex-shrink-0">✓</span>
    <span>{text}</span>
  </div>
);

export default ConsentScreen;
