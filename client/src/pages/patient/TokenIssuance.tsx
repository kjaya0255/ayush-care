import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import { CheckCircle, AlertTriangle, Printer, Clock } from 'lucide-react';
import KioskButton from '../../components/ui/KioskButton';

const TokenIssuance: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const clearSession = useSessionStore((s) => s.clearSession);
  const language = session?.language || 'en';
  const [countdown, setCountdown] = useState(60);

  const t = (en: string, hi: string) => language === 'hi' ? hi : en;

  const isEmergency = session?.redFlagTriggered;

  useEffect(() => {
    // 60-second auto-clear
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          clearSession();
          navigate('/kiosk');
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [clearSession, navigate]);

  if (isEmergency) {
    return (
      <div className="min-h-screen bg-red-700 flex flex-col items-center justify-center p-8">
        <div className="text-center space-y-8">
          <AlertTriangle className="w-40 h-40 mx-auto text-red-200 animate-pulse" />
          <div className="bg-red-800 rounded-3xl border-4 border-red-400 p-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              {t('⚠️ EMERGENCY ALERT', '⚠️ आपातकाल')}
            </h1>
            <p className="text-3xl text-red-100 mb-6">
              {t(
                'Proceed IMMEDIATELY to Emergency / Casualty Department',
                'तुरंत आपातकालीन विभाग में जाएं'
              )}
            </p>
            <div className="bg-red-900 rounded-2xl p-6 inline-block">
              <p className="text-5xl font-mono font-bold text-yellow-300">
                TOKEN #{session?.tokenNumber}
              </p>
              <p className="text-2xl text-red-200 mt-2">
                {t('Priority: EMERGENCY', 'प्राथमिकता: आपातकाल')}
              </p>
            </div>
          </div>
          <p className="text-2xl text-red-200">
            {t('Your case has been elevated to Position #1', 'आपका मामला स्थिति #1 पर है')}
          </p>
          <p className="text-xl text-red-300">
            {t(`Screen clears in ${countdown}s`, `स्क्रीन ${countdown} सेकंड में साफ होगी`)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-10 max-w-2xl w-full">
        <CheckCircle className="w-32 h-32 mx-auto text-green-600" />

        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {t('Registration Complete!', 'पंजीकरण पूर्ण!')}
          </h1>
          <p className="text-3xl text-gray-700 font-hindi">
            {t('Your intake has been submitted.', 'आपका पंजीकरण जमा हो गया है।')}
          </p>
        </div>

        <div className="bg-white rounded-3xl border-4 border-orange-300 shadow-2xl p-12">
          <p className="text-2xl text-gray-600 mb-4">
            {t('Your Queue Token', 'आपका टोकन नंबर')}
          </p>
          <p className="text-8xl font-mono font-bold text-orange-600 tracking-widest">
            {session?.tokenNumber || 'TKN-001'}
          </p>
          <p className="text-2xl text-gray-600 mt-4">
            {t('Department', 'विभाग')}: {session?.department === 'ayush' ? 'AYUSH' : t('General Medicine', 'सामान्य चिकित्सा')}
          </p>
        </div>

        <div className="bg-orange-50 rounded-2xl border-2 border-orange-200 p-6 space-y-3">
          <p className="text-xl text-orange-800">
            ✓ {t('Doctor will call your token number', 'डॉक्टर आपका टोकन नंबर बुलाएंगे')}
          </p>
          <p className="text-xl text-orange-800">
            ✓ {t('Sit in the waiting area', 'प्रतीक्षा क्षेत्र में बैठें')}
          </p>
          <p className="text-xl text-orange-800">
            ✓ {t('All your information is ready for the doctor', 'आपकी सारी जानकारी डॉक्टर के लिए तैयार है')}
          </p>
        </div>

        <KioskButton
          variant="secondary"
          size="lg"
          icon={<Printer className="w-7 h-7" />}
          onClick={() => window.print()}
        >
          {t('Print Token', 'टोकन प्रिंट करें')}
        </KioskButton>

        <div className="flex items-center justify-center gap-3 text-gray-500">
          <Clock className="w-6 h-6" />
          <p className="text-xl">
            {t(
              `Screen will clear in ${countdown} seconds for next patient`,
              `${countdown} सेकंड में अगले मरीज़ के लिए स्क्रीन साफ होगी`
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TokenIssuance;
