import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskButton from '../../components/ui/KioskButton';
import { StateEmblem } from '../../components/shared/KioskHeader';
import type { Language } from '../../types';

const languages: { code: Language; label: string; nativeLabel: string; flag: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी', flag: '🇮🇳' },
];

const LanguageSelection: FC = () => {
  const navigate = useNavigate();
  const createSession = useSessionStore((s) => s.createSession);

  const handleLanguageSelect = (lang: Language) => {
    createSession(lang, 'general');
    navigate('/kiosk/department');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex flex-col">
      {/* Header */}
      <div className="bg-white border-b-4 border-orange-500 shadow py-6 px-8">
        <div className="flex items-center gap-6">
          <StateEmblem size={56} />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Select Your Language</h1>
            <p className="text-2xl text-gray-700 font-hindi mt-1">अपनी भाषा चुनें</p>
          </div>
        </div>
      </div>

      {/* Step indicator */}
      <StepIndicator current={1} total={10} />

      {/* Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-semibold text-gray-900 mb-3">
            Welcome to AYUSH-Care
          </h2>
          <h3 className="text-3xl font-semibold text-gray-800 font-hindi mb-2">
            आयुष-केयर में आपका स्वागत है
          </h3>
          <p className="text-xl text-gray-600 mt-4">
            Please choose the language you are comfortable in
          </p>
          <p className="text-xl text-gray-600 font-hindi mt-1">
            कृपया अपनी सहज भाषा चुनें
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              className="group relative bg-white rounded-3xl border-4 border-gray-200 hover:border-orange-500 shadow-lg hover:shadow-2xl transition-all duration-200 p-10 text-center active:scale-95 focus-visible:outline-4 focus-visible:outline-orange-400 min-h-[200px]"
            >
              <div className="text-7xl mb-4">{lang.flag}</div>
              <p className="text-4xl font-bold text-gray-900 mb-2">{lang.nativeLabel}</p>
              <p className="text-xl text-gray-500">{lang.label}</p>
              <div className="absolute top-4 right-4 w-8 h-8 bg-orange-100 rounded-full group-hover:bg-orange-500 transition-colors" />
            </button>
          ))}
        </div>

        <p className="mt-14 text-xl text-gray-500 text-center">
          More languages coming soon • अधिक भाषाएं जल्द आएंगी
        </p>
      </main>
    </div>
  );
};

export const StepIndicator: FC<{ current: number; total: number }> = ({ current, total }) => {
  return (
    <div className="bg-orange-50 border-b border-orange-100 px-8 py-3">
      <div className="flex items-center gap-3 max-w-5xl mx-auto">
        <span className="text-lg text-orange-700 font-semibold whitespace-nowrap">
          Step {current} / {total}
        </span>
        <div className="flex-1 bg-orange-200 rounded-full h-3">
          <div
            className="bg-orange-500 rounded-full h-3 transition-all duration-500"
            style={{ width: `${(current / total) * 100}%` }}
          />
        </div>
        <span className="text-lg text-orange-700 font-semibold whitespace-nowrap">
          {Math.round((current / total) * 100)}%
        </span>
      </div>
    </div>
  );
};

export default LanguageSelection;
