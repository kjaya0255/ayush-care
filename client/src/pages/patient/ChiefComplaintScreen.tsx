import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskHeader from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { StepIndicator } from './LanguageSelection';
import { Mic, AlertCircle } from 'lucide-react';

const ChiefComplaintScreen: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const setChiefComplaint = useSessionStore((s) => s.setChiefComplaint);
  const triggerRedFlag = useSessionStore((s) => s.triggerRedFlag);

  const language = session?.language || 'en';
  const [complaint, setComplaint] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [redFlagDetected, setRedFlagDetected] = useState(false);

  const t = (en: string, hi: string) => language === 'hi' ? hi : en;

  // Red flag keywords (simplified)
  const RED_FLAG_KEYWORDS = [
    'chest pain',
    'crushing',
    'left arm',
    'facial droop',
    'weakness',
    'speech slurring',
    'stridor',
    'cyanosis',
    'hematemesis',
    'सीने में दर्द',
    'बाएं हाथ',
    'चेहरे की कमजोरी',
  ];

  const checkRedFlags = (text: string) => {
    const lowerText = text.toLowerCase();
    for (const flag of RED_FLAG_KEYWORDS) {
      if (lowerText.includes(flag.toLowerCase())) {
        setRedFlagDetected(true);
        return true;
      }
    }
    return false;
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert(t('Voice input not supported', 'वॉइस इनपुट समर्थित नहीं'));
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.continuous = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setComplaint(transcript);
      checkRedFlags(transcript);
    };

    recognition.start();
  };

  const handleContinue = () => {
    if (!complaint.trim()) return;
    
    setChiefComplaint(complaint);

    if (redFlagDetected) {
      triggerRedFlag();
      navigate('/kiosk/token'); // Skip to emergency routing
    } else {
      navigate('/kiosk/questionnaire');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex flex-col">
      <KioskHeader
        title="Chief Complaint"
        titleHi="मुख्य शिकायत"
        language={language}
      />
      <StepIndicator current={5} total={10} />

      <main className="flex-1 container mx-auto px-8 py-10 max-w-3xl">
        {redFlagDetected && (
          <div className="bg-red-100 border-4 border-red-500 rounded-2xl p-8 mb-8 flex items-center gap-6 animate-pulse">
            <AlertCircle className="w-16 h-16 text-red-700 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-red-900 mb-2">
                {t('Emergency symptoms detected', 'आपातकालीन लक्षण का पता चला')}
              </h3>
              <p className="text-xl text-red-800">
                {t(
                  'Please proceed immediately to Emergency/Casualty after submitting.',
                  'कृपया सबमिट करने के बाद तुरंत आपातकालीन विभाग में जाएं।'
                )}
              </p>
            </div>
          </div>
        )}

        <h2 className="text-3xl font-semibold text-gray-900 mb-8">
          {t(
            'Please describe your main health concern today.',
            'कृपया आज की अपनी मुख्य स्वास्थ्य चिंता बताएं।'
          )}
        </h2>

        <div className="bg-white rounded-3xl border-4 border-gray-200 shadow-xl p-8 space-y-6">
          <textarea
            value={complaint}
            onChange={(e) => {
              setComplaint(e.target.value);
              checkRedFlags(e.target.value);
            }}
            placeholder={t(
              'e.g. Knee pain for 2 weeks, or tap the microphone to speak...',
              'जैसे घुटने में 2 सप्ताह से दर्द, या माइक्रोफोन दबाकर बोलें...'
            )}
            rows={6}
            className="w-full border-3 border-gray-300 rounded-xl px-6 py-4 text-2xl focus:border-orange-500 focus:outline-none resize-none"
          />

          <KioskButton
            variant="secondary"
            size="lg"
            fullWidth
            onClick={handleVoiceInput}
            icon={<Mic className={`w-7 h-7 ${isListening ? 'animate-pulse text-red-500' : ''}`} />}
          >
            {isListening
              ? t('Listening...', 'सुन रहे हैं...')
              : t('🎤 Speak Your Complaint', '🎤 अपनी शिकायत बोलें')}
          </KioskButton>
        </div>

        <p className="text-xl text-gray-600 mt-8 text-center">
          {t(
            'You will be asked follow-up questions next.',
            'आगे आपसे अनुवर्ती प्रश्न पूछे जाएंगे।'
          )}
        </p>

        <div className="mt-10 flex gap-6">
          <KioskButton variant="secondary" size="lg" onClick={() => navigate(-1)} className="flex-1">
            {t('← Back', '← वापस')}
          </KioskButton>
          <KioskButton
            size="lg"
            onClick={handleContinue}
            disabled={!complaint.trim()}
            className="flex-1"
            variant={redFlagDetected ? 'emergency' : 'primary'}
          >
            {redFlagDetected
              ? t('⚠️ Continue to Emergency', '⚠️ आपातकाल में जाएं')
              : t('Continue →', 'आगे बढ़ें →')}
          </KioskButton>
        </div>
      </main>
    </div>
  );
};

export default ChiefComplaintScreen;
