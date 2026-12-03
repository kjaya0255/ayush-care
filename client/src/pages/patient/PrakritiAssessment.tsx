import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../stores/sessionStore';
import KioskHeader from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { StepIndicator } from './LanguageSelection';
import { PRAKRITI_QUESTIONS } from '../../config/prakritiQuestions';
import type { PrakritiAssessment as PrakritiType, DoshaDominance } from '../../types';

const PrakritiAssessment: FC = () => {
  const navigate = useNavigate();
  const session = useSessionStore((s) => s.session);
  const updatePrakriti = useSessionStore((s) => s.updatePrakriti);

  const language = session?.language || 'en';
  const t = (en: string, hi: string) => language === 'hi' ? hi : en;

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'vata' | 'pitta' | 'kapha'>>({});

  const question = PRAKRITI_QUESTIONS[currentQ];

  const handleAnswer = (value: 'vata' | 'pitta' | 'kapha') => {
    const newAnswers = { ...answers, [question.id]: value };
    setAnswers(newAnswers);

    if (currentQ + 1 >= PRAKRITI_QUESTIONS.length) {
      computeAndSave(newAnswers);
    } else {
      setCurrentQ((c) => c + 1);
    }
  };

  const computeAndSave = (finalAnswers: Record<string, 'vata' | 'pitta' | 'kapha'>) => {
    let vata = 0, pitta = 0, kapha = 0;
    Object.values(finalAnswers).forEach((v) => {
      if (v === 'vata') vata++;
      else if (v === 'pitta') pitta++;
      else kapha++;
    });

    const total = 15;
    const vataP = (vata / total) * 100;
    const pittaP = (pitta / total) * 100;
    const kaphaP = (kapha / total) * 100;

    let dominance: DoshaDominance;
    const max = Math.max(vata, pitta, kapha);
    const isEqual = vata === pitta && pitta === kapha;

    if (isEqual) {
      dominance = 'Sama_Tridoshic';
    } else if (vata === max && vata === pitta) {
      dominance = 'Dwandwaja_VataPitta';
    } else if (vata === max && vata === kapha) {
      dominance = 'Dwandwaja_VataKapha';
    } else if (pitta === max && pitta === kapha) {
      dominance = 'Dwandwaja_PittaKapha';
    } else if (vata === max) {
      dominance = 'Ekadoshaja_Vata';
    } else if (pitta === max) {
      dominance = 'Ekadoshaja_Pitta';
    } else {
      dominance = 'Ekadoshaja_Kapha';
    }

    const prakriti: PrakritiType = {
      vataPoints: vata,
      pittaPoints: pitta,
      kaphaPoints: kapha,
      vataPercent: Math.round(vataP),
      pittaPercent: Math.round(pittaP),
      kaphaPercent: Math.round(kaphaP),
      dominance,
      answers: finalAnswers,
      computedAt: new Date().toISOString(),
    };

    updatePrakriti(prakriti);
    navigate('/kiosk/documents');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
      <KioskHeader
        title="Prakriti Assessment"
        titleHi="प्राकृति आकलन"
        language={language}
      />
      <StepIndicator current={8} total={10} />

      <main className="flex-1 container mx-auto px-8 py-10 max-w-3xl">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xl text-gray-600">
              {t('Question', 'प्रश्न')} {currentQ + 1} / {PRAKRITI_QUESTIONS.length}
            </span>
            <span className="text-xl text-green-700 font-semibold">
              {t('Charaka Samhita Assessment', 'चरक संहिता आकलन')}
            </span>
          </div>
          <div className="bg-green-200 rounded-full h-3">
            <div
              className="bg-green-600 rounded-full h-3 transition-all"
              style={{ width: `${((currentQ + 1) / PRAKRITI_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl border-4 border-green-200 shadow-xl p-10 space-y-8">
          <h2 className="text-3xl font-semibold text-gray-900">
            {language === 'hi' ? question.textHi : question.text}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {question.options?.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleAnswer(opt.value as 'vata' | 'pitta' | 'kapha')}
                className={`w-full text-left rounded-2xl border-3 p-6 text-xl font-medium transition-all active:scale-95 ${
                  opt.value === 'vata'
                    ? 'border-blue-300 hover:bg-blue-50 hover:border-blue-500'
                    : opt.value === 'pitta'
                    ? 'border-red-300 hover:bg-red-50 hover:border-red-500'
                    : 'border-yellow-300 hover:bg-yellow-50 hover:border-yellow-500'
                }`}
              >
                <span className="text-sm font-bold uppercase tracking-widest block mb-1 opacity-60">
                  {opt.value.toUpperCase()}
                </span>
                {language === 'hi' ? opt.labelHi : opt.label}
              </button>
            ))}
          </div>
        </div>

        {currentQ > 0 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setCurrentQ((c) => c - 1)}
              className="text-gray-500 text-xl underline"
            >
              {t('← Previous question', '← पिछला प्रश्न')}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default PrakritiAssessment;
