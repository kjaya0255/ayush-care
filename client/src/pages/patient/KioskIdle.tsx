import { FC, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StateEmblem } from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { HandPointer } from 'lucide-react';

const KioskIdle: FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleTouch = () => {
      navigate('/kiosk/language');
    };

    // Auto-navigate on any screen interaction
    document.addEventListener('click', handleTouch);
    document.addEventListener('touchstart', handleTouch);

    return () => {
      document.removeEventListener('click', handleTouch);
      document.removeEventListener('touchstart', handleTouch);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 flex items-center justify-center p-8">
      <div className="text-center space-y-12 animate-pulse">
        <StateEmblem size={120} />
        
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            AYUSH-Care MediKiosk
          </h1>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-800 mb-2 font-hindi">
            आयुष-केयर मेडीकियोस्क
          </h2>
          <p className="text-2xl text-gray-600 mt-6">
            All India Institute of Ayurveda (AIIA)
          </p>
          <p className="text-xl text-gray-600 font-hindi">
            अखिल भारतीय आयुर्वेद संस्थान
          </p>
        </div>

        <div className="pt-8">
          <HandPointer className="w-20 h-20 mx-auto text-orange-500 mb-6 animate-bounce" />
          <KioskButton size="xl" className="text-3xl px-16">
            Touch to Start • स्पर्श करके शुरू करें
          </KioskButton>
        </div>

        <div className="pt-8 text-gray-500 text-lg">
          <p>Bilingual Clinical Intake Terminal</p>
          <p className="font-hindi">द्विभाषी नैदानिक पंजीकरण टर्मिनल</p>
        </div>
      </div>
    </div>
  );
};

export default KioskIdle;
