import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskHeader from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { StepIndicator } from './LanguageSelection';
import { Camera, Upload, FileText } from 'lucide-react';

const DocumentScanner: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const language = session?.language || 'en';
  const [uploadedCount, setUploadedCount] = useState(0);

  const t = (en: string, hi: string) => language === 'hi' ? hi : en;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedCount(e.target.files.length);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex flex-col">
      <KioskHeader
        title="Document Scanner"
        titleHi="दस्तावेज़ स्कैनर"
        language={language}
      />
      <StepIndicator current={9} total={10} />

      <main className="flex-1 container mx-auto px-8 py-10 max-w-3xl">
        <h2 className="text-3xl font-semibold text-gray-900 mb-8">
          {t(
            'Upload prescriptions, lab reports, or medical documents',
            'प्रिस्क्रिप्शन, लैब रिपोर्ट या मेडिकल दस्तावेज़ अपलोड करें'
          )}
        </h2>

        <div className="bg-white rounded-3xl border-4 border-dashed border-gray-300 shadow-xl p-12 text-center space-y-6">
          <Camera className="w-24 h-24 mx-auto text-gray-400" />
          
          <div>
            <p className="text-2xl text-gray-700 mb-2">
              {t('Tap to capture or upload documents', 'दस्तावेज़ कैप्चर या अपलोड करें')}
            </p>
            <p className="text-xl text-gray-500">
              {t('OCR extraction with Groq Llama 4 Scout + RapidOCR', 'OCR निष्कर्षण: Groq Llama 4 Scout + RapidOCR')}
            </p>
          </div>

          <label className="cursor-pointer">
            <input
              type="file"
              multiple
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              className="hidden"
            />
            <KioskButton
              as="span"
              variant="primary"
              size="lg"
              icon={<Upload className="w-7 h-7" />}
            >
              {t('Select Files', 'फाइलें चुनें')}
            </KioskButton>
          </label>

          {uploadedCount > 0 && (
            <div className="bg-green-100 border-2 border-green-400 rounded-xl p-4">
              <FileText className="w-8 h-8 mx-auto text-green-700 mb-2" />
              <p className="text-xl text-green-800 font-semibold">
                {uploadedCount} {t('document(s) uploaded', 'दस्तावेज़ अपलोड किए गए')}
              </p>
            </div>
          )}
        </div>

        <p className="text-xl text-gray-600 mt-8 text-center">
          {t('Skip if you have no documents', 'यदि कोई दस्तावेज़ नहीं है तो छोड़ें')}
        </p>

        <div className="mt-10 flex gap-6">
          <KioskButton variant="secondary" size="lg" onClick={() => navigate(-1)} className="flex-1">
            {t('← Back', '← वापस')}
          </KioskButton>
          <KioskButton size="lg" onClick={() => navigate('/kiosk/token')} className="flex-1">
            {t('Finish & Get Token →', 'समाप्त करें और टोकन प्राप्त करें →')}
          </KioskButton>
        </div>
      </main>
    </div>
  );
};

export default DocumentScanner;
