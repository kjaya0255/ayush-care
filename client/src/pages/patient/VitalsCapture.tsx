import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskHeader from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { StepIndicator } from './LanguageSelection';
import type { Vitals } from '../../types';
import { Heart, Thermometer, Activity, Scale } from 'lucide-react';

const VitalsCapture: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const updateVitals = useSessionStore((s) => s.updateVitals);
  const language = session?.language || 'en';

  const t = (en: string, hi: string) => language === 'hi' ? hi : en;

  const [vitals, setVitals] = useState({
    systolic: '',
    diastolic: '',
    heartRate: '',
    temperature: '',
    oxygenSaturation: '',
    weight: '',
    height: '',
  });

  const handleContinue = () => {
    const v: Vitals = {
      bloodPressureSystolic: vitals.systolic ? Number(vitals.systolic) : undefined,
      bloodPressureDiastolic: vitals.diastolic ? Number(vitals.diastolic) : undefined,
      heartRate: vitals.heartRate ? Number(vitals.heartRate) : undefined,
      temperature: vitals.temperature ? Number(vitals.temperature) : undefined,
      oxygenSaturation: vitals.oxygenSaturation ? Number(vitals.oxygenSaturation) : undefined,
      weight: vitals.weight ? Number(vitals.weight) : undefined,
      height: vitals.height ? Number(vitals.height) : undefined,
      capturedAt: new Date().toISOString(),
    };
    updateVitals(v);
    
    if (session?.department === 'ayush') {
      navigate('/kiosk/prakriti');
    } else {
      navigate('/kiosk/documents');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex flex-col">
      <KioskHeader
        title="Vitals Capture"
        titleHi="महत्वपूर्ण संकेत"
        language={language}
      />
      <StepIndicator current={7} total={10} />

      <main className="flex-1 container mx-auto px-8 py-10 max-w-3xl">
        <h2 className="text-3xl font-semibold text-gray-900 mb-8">
          {t(
            'Please enter your vital signs (ask the nurse if needed)',
            'कृपया अपने महत्वपूर्ण संकेत दर्ज करें (नर्स से पूछें)'
          )}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <VitalCard
            icon={<Heart className="w-8 h-8 text-red-500" />}
            label={t('Blood Pressure (mmHg)', 'रक्तचाप (mmHg)')}
          >
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={vitals.systolic}
                onChange={(e) => setVitals({ ...vitals, systolic: e.target.value })}
                placeholder="120"
                className="w-24 border-2 border-gray-300 rounded-lg px-3 py-3 text-xl text-center"
              />
              <span className="text-2xl text-gray-500">/</span>
              <input
                type="number"
                value={vitals.diastolic}
                onChange={(e) => setVitals({ ...vitals, diastolic: e.target.value })}
                placeholder="80"
                className="w-24 border-2 border-gray-300 rounded-lg px-3 py-3 text-xl text-center"
              />
            </div>
          </VitalCard>

          <VitalCard
            icon={<Activity className="w-8 h-8 text-pink-500" />}
            label={t('Heart Rate (bpm)', 'हृदय गति (bpm)')}
          >
            <input
              type="number"
              value={vitals.heartRate}
              onChange={(e) => setVitals({ ...vitals, heartRate: e.target.value })}
              placeholder="72"
              className="w-32 border-2 border-gray-300 rounded-lg px-3 py-3 text-xl text-center"
            />
          </VitalCard>

          <VitalCard
            icon={<Thermometer className="w-8 h-8 text-orange-500" />}
            label={t('Temperature (°C)', 'तापमान (°C)')}
          >
            <input
              type="number"
              step="0.1"
              value={vitals.temperature}
              onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
              placeholder="36.6"
              className="w-32 border-2 border-gray-300 rounded-lg px-3 py-3 text-xl text-center"
            />
          </VitalCard>

          <VitalCard
            icon={<Activity className="w-8 h-8 text-blue-500" />}
            label={t('Oxygen Saturation (%)', 'ऑक्सीजन संतृप्ति (%)')}
          >
            <input
              type="number"
              value={vitals.oxygenSaturation}
              onChange={(e) => setVitals({ ...vitals, oxygenSaturation: e.target.value })}
              placeholder="98"
              min={1}
              max={100}
              className="w-32 border-2 border-gray-300 rounded-lg px-3 py-3 text-xl text-center"
            />
          </VitalCard>

          <VitalCard
            icon={<Scale className="w-8 h-8 text-green-500" />}
            label={t('Weight (kg)', 'वजन (किग्रा)')}
          >
            <input
              type="number"
              value={vitals.weight}
              onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
              placeholder="65"
              className="w-32 border-2 border-gray-300 rounded-lg px-3 py-3 text-xl text-center"
            />
          </VitalCard>

          <VitalCard
            icon={<Scale className="w-8 h-8 text-teal-500" />}
            label={t('Height (cm)', 'ऊंचाई (सेमी)')}
          >
            <input
              type="number"
              value={vitals.height}
              onChange={(e) => setVitals({ ...vitals, height: e.target.value })}
              placeholder="165"
              className="w-32 border-2 border-gray-300 rounded-lg px-3 py-3 text-xl text-center"
            />
          </VitalCard>
        </div>

        <div className="mt-10 flex gap-6">
          <KioskButton variant="secondary" size="lg" onClick={() => navigate(-1)} className="flex-1">
            {t('← Back', '← वापस')}
          </KioskButton>
          <KioskButton size="lg" onClick={handleContinue} className="flex-1">
            {t('Continue →', 'आगे बढ़ें →')}
          </KioskButton>
        </div>
      </main>
    </div>
  );
};

const VitalCard: FC<{ icon: React.ReactNode; label: string; children: React.ReactNode }> = ({
  icon, label, children
}) => (
  <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-md">
    <div className="flex items-center gap-3 mb-4">
      {icon}
      <span className="text-xl font-semibold text-gray-800">{label}</span>
    </div>
    {children}
  </div>
);

export default VitalsCapture;
