import { FC } from 'react';

interface KioskHeaderProps {
  title: string;
  titleHi?: string;
  language: 'en' | 'hi';
  showEmblem?: boolean;
}

const KioskHeader: FC<KioskHeaderProps> = ({ title, titleHi, language, showEmblem = true }) => {
  return (
    <header className="bg-gradient-to-r from-ayush-saffron via-ayush-white to-ayush-green border-b-4 border-ayush-navy shadow-lg">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {showEmblem && (
              <div className="flex-shrink-0">
                <StateEmblem size={64} />
              </div>
            )}
            <div>
              <h1 className="text-kiosk-lg md:text-kiosk-xl font-bold text-gray-900 leading-tight">
                {language === 'hi' && titleHi ? titleHi : title}
              </h1>
              <p className="text-kiosk-xs text-gray-700 mt-1">
                AYUSH-Care MediKiosk
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default KioskHeader;

// ─── State Emblem (Ashoka Lion Capital) ──────────────────────────────────────

export const StateEmblem: FC<{ size?: number }> = ({ size = 48 }) => {
  return (
    <div
      className="rounded-full bg-white border-4 border-ayush-navy flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className="w-full h-full p-2"
      >
        {/* Ashoka Chakra */}
        <circle cx="50" cy="50" r="40" fill="none" stroke="#000080" strokeWidth="2" />
        <circle cx="50" cy="50" r="6" fill="#000080" />
        {[...Array(24)].map((_, i) => {
          const angle = (i * 360) / 24;
          const rad = (angle * Math.PI) / 180;
          const x1 = 50 + 6 * Math.cos(rad);
          const y1 = 50 + 6 * Math.sin(rad);
          const x2 = 50 + 40 * Math.cos(rad);
          const y2 = 50 + 40 * Math.sin(rad);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#000080" strokeWidth="1" />;
        })}
      </svg>
    </div>
  );
};
