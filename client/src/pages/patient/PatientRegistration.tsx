import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskHeader from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { StepIndicator } from './LanguageSelection';
import type { PatientRegistration as RegType } from '../../types';

const PatientRegistration: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const updateRegistration = useSessionStore((s) => s.updateRegistration);

  const language = session?.language || 'en';

  const [form, setForm] = useState({
    fullName: '',
    age: '',
    gender: 'male' as 'male' | 'female' | 'other',
    phoneLastFour: '',
    knownAllergies: '',
    chronicConditions: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const t = (en: string, hi: string) => language === 'hi' ? hi : en;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = t('Full name is required', 'पूरा नाम आवश्यक है');
    if (!form.age || Number(form.age) < 1 || Number(form.age) > 120) {
      errs.age = t('Valid age is required', 'मान्य आयु आवश्यक है');
    }
    if (form.phoneLastFour && form.phoneLastFour.length !== 4) {
      errs.phoneLastFour = t('Enter last 4 digits only', 'केवल अंतिम 4 अंक दर्ज करें');
    }
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const reg: RegType = {
      fullName: form.fullName.trim(),
      age: Number(form.age),
      gender: form.gender,
      phoneLastFour: form.phoneLastFour,
      knownAllergies: form.knownAllergies
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      chronicConditions: form.chronicConditions
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      currentMedications: [],
      pastSurgeries: [],
    };

    updateRegistration(reg);
    navigate('/kiosk/consent');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex flex-col">
      <KioskHeader
        title="Patient Registration"
        titleHi="रोगी पंजीकरण"
        language={language}
      />
      <StepIndicator current={3} total={10} />

      <main className="flex-1 container mx-auto px-8 py-10 max-w-3xl">
        <p className="text-2xl text-gray-700 mb-10">
          {t('Please fill in your basic details.', 'कृपया अपनी बुनियादी जानकारी भरें।')}
        </p>

        <div className="space-y-8">
          {/* Full Name */}
          <div>
            <label className="block text-2xl font-semibold text-gray-800 mb-3">
              {t('Full Name', 'पूरा नाम')} *
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder={t('Enter your full name', 'अपना पूरा नाम दर्ज करें')}
              className="w-full border-3 border-gray-300 rounded-xl px-6 py-4 text-2xl focus:border-orange-500 focus:outline-none"
            />
            {errors.fullName && <p className="text-red-600 text-xl mt-2">{errors.fullName}</p>}
          </div>

          {/* Age and Gender Row */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="block text-2xl font-semibold text-gray-800 mb-3">
                {t('Age (years)', 'आयु (वर्ष)')} *
              </label>
              <input
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                min={1}
                max={120}
                placeholder="25"
                className="w-full border-3 border-gray-300 rounded-xl px-6 py-4 text-2xl focus:border-orange-500 focus:outline-none"
              />
              {errors.age && <p className="text-red-600 text-xl mt-2">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-2xl font-semibold text-gray-800 mb-3">
                {t('Gender', 'लिंग')} *
              </label>
              <div className="flex gap-3">
                {(['male', 'female', 'other'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setForm({ ...form, gender: g })}
                    className={`flex-1 py-4 rounded-xl text-xl font-semibold border-3 transition-colors ${
                      form.gender === g
                        ? 'bg-orange-500 text-white border-orange-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-orange-300'
                    }`}
                  >
                    {t(
                      g.charAt(0).toUpperCase() + g.slice(1),
                      g === 'male' ? 'पुरुष' : g === 'female' ? 'महिला' : 'अन्य'
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Phone last 4 */}
          <div>
            <label className="block text-2xl font-semibold text-gray-800 mb-3">
              {t('Mobile Number (last 4 digits only)', 'मोबाइल नंबर (केवल अंतिम 4 अंक)')}
            </label>
            <input
              type="tel"
              value={form.phoneLastFour}
              onChange={(e) => setForm({ ...form, phoneLastFour: e.target.value.replace(/\D/g, '').slice(0, 4) })}
              placeholder="XXXX"
              maxLength={4}
              className="w-48 border-3 border-gray-300 rounded-xl px-6 py-4 text-2xl text-center tracking-widest focus:border-orange-500 focus:outline-none"
            />
            {errors.phoneLastFour && <p className="text-red-600 text-xl mt-2">{errors.phoneLastFour}</p>}
          </div>

          {/* Known Allergies */}
          <div>
            <label className="block text-2xl font-semibold text-gray-800 mb-3">
              {t('Known Allergies (separate by comma)', 'ज्ञात एलर्जी (अल्पविराम से अलग करें)')}
            </label>
            <input
              type="text"
              value={form.knownAllergies}
              onChange={(e) => setForm({ ...form, knownAllergies: e.target.value })}
              placeholder={t('e.g. Penicillin, Sulfa drugs', 'जैसे पेनिसिलिन, सल्फा दवाएं')}
              className="w-full border-3 border-gray-300 rounded-xl px-6 py-4 text-xl focus:border-orange-500 focus:outline-none"
            />
          </div>

          {/* Chronic Conditions */}
          <div>
            <label className="block text-2xl font-semibold text-gray-800 mb-3">
              {t('Chronic Conditions (separate by comma)', 'पुरानी बीमारियां (अल्पविराम से अलग करें)')}
            </label>
            <input
              type="text"
              value={form.chronicConditions}
              onChange={(e) => setForm({ ...form, chronicConditions: e.target.value })}
              placeholder={t('e.g. Diabetes, Hypertension', 'जैसे मधुमेह, उच्च रक्तचाप')}
              className="w-full border-3 border-gray-300 rounded-xl px-6 py-4 text-xl focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-12 flex gap-6">
          <KioskButton
            variant="secondary"
            size="lg"
            onClick={() => navigate(-1)}
            className="flex-1"
          >
            {t('← Back', '← वापस')}
          </KioskButton>
          <KioskButton
            size="lg"
            onClick={handleSubmit}
            className="flex-2"
            fullWidth
          >
            {t('Continue →', 'आगे बढ़ें →')}
          </KioskButton>
        </div>
      </main>
    </div>
  );
};

export default PatientRegistration;
