// ─── 15 Charaka Samhita Prakriti Markers ─────────────────────────────────────
// Vimana Sthana Chapter 8 — Deterministic Constitutional Classification

import type { ClinicalQuestion } from '../types';

export const PRAKRITI_QUESTIONS: ClinicalQuestion[] = [
  {
    id: 'body_frame',
    text: 'Describe your body frame and build',
    textHi: 'अपने शरीर की संरचना बताएं',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Thin / Light / Difficulty gaining weight', labelHi: 'दुबला / हल्का / वजन बढ़ाना मुश्किल', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Medium / Moderate / Athletic', labelHi: 'मध्यम / संतुलित / एथलेटिक', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Heavy / Broad / Gains weight easily', labelHi: 'भारी / चौड़ा / आसानी से वजन बढ़ता है', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'skin_texture',
    text: 'What is your skin type?',
    textHi: 'आपकी त्वचा किस प्रकार की है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Dry / Rough / Thin', labelHi: 'सूखी / खुरदुरी / पतली', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Warm / Soft / Prone to redness', labelHi: 'गर्म / कोमल / लालिमा होती है', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Oily / Moist / Smooth', labelHi: 'तैलीय / नम / चिकनी', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'hair_quality',
    text: 'Describe your hair',
    textHi: 'अपने बालों का वर्णन करें',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Dry / Frizzy / Brittle', labelHi: 'सूखे / घुंघराले / टूटते हैं', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Fine / Silky / Early graying', labelHi: 'महीन / रेशमी / जल्दी सफेद', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Thick / Strong / Oily', labelHi: 'घने / मजबूत / तैलीय', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'eyes',
    text: 'Describe your eyes',
    textHi: 'अपनी आंखों का वर्णन करें',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Small / Dry / Dark', labelHi: 'छोटी / सूखी / काली', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Penetrating / Sensitive to light / Reddish', labelHi: 'तीखी / रोशनी से परेशानी / लालिमा', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Large / Moist / White/clear sclera', labelHi: 'बड़ी / नम / साफ सफेद हिस्सा', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'appetite',
    text: 'How is your appetite?',
    textHi: 'आपकी भूख कैसी है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Variable / Irregular / Easily disturbed', labelHi: 'बदलती रहती है / अनियमित / जल्दी गड़बड़', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Strong / Sharp / Cannot skip meals', labelHi: 'तेज / भूख ज्यादा / खाना नहीं छोड़ सकते', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Steady / Low / Can skip meals easily', labelHi: 'स्थिर / कम / आसानी से खाना छोड़ सकते', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'digestion',
    text: 'How is your digestion (Agni)?',
    textHi: 'आपका पाचन (अग्नि) कैसा है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Irregular / Bloating / Gas', labelHi: 'अनियमित / पेट फूलना / गैस', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Strong / Fast / Hyperacidity', labelHi: 'मजबूत / तेज / एसिडिटी', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Slow / Heavy / Sluggish', labelHi: 'धीमा / भारी / सुस्त', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'bowel_movement',
    text: 'How is your bowel movement (Kostha)?',
    textHi: 'आपका मल त्याग (कोष्ठ) कैसा है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Dry / Hard / Constipation tendency', labelHi: 'सूखा / कठोर / कब्ज की प्रवृत्ति', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Regular / Soft / Loose stools if upset', labelHi: 'नियमित / नरम / परेशान होने पर दस्त', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Slow / Heavy / Well-formed', labelHi: 'धीमा / भारी / सही बना', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'thirst',
    text: 'How is your thirst?',
    textHi: 'आपकी प्यास कैसी है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Variable / Scanty', labelHi: 'बदलती रहती / कम', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Excessive / Strong', labelHi: 'ज्यादा / तेज', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Low / Scanty', labelHi: 'कम / बहुत कम', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'sweat',
    text: 'How much do you sweat?',
    textHi: 'आप कितना पसीना बहाते हैं?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Scanty / Little sweating', labelHi: 'बहुत कम / थोड़ा पसीना', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Profuse / Heavy sweating', labelHi: 'ज्यादा / भारी पसीना', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Moderate / Oily', labelHi: 'मध्यम / चिपचिपा', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'sleep',
    text: 'How is your sleep?',
    textHi: 'आपकी नींद कैसी है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Light / Disturbed / Easily interrupted', labelHi: 'हल्की / बाधित / जल्दी टूट जाती', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Moderate / Sound but short', labelHi: 'मध्यम / गहरी पर कम', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Deep / Heavy / Long duration', labelHi: 'गहरी / भारी / लंबी', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'temperature_preference',
    text: 'What temperature do you prefer?',
    textHi: 'आपको कौन सा तापमान पसंद है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Prefer warmth / Dislike cold & wind', labelHi: 'गर्मी पसंद / ठंड से परेशानी', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Prefer cool / Dislike heat', labelHi: 'ठंडक पसंद / गर्मी से परेशानी', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Comfortable in cold / Dislike damp & humidity', labelHi: 'ठंड में आरामदायक / नमी से परेशानी', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'mental_temperament',
    text: 'Describe your mental nature',
    textHi: 'अपनी मानसिक प्रकृति बताएं',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Quick thinking / Anxious / Restless', labelHi: 'तेज सोच / चिंतित / बेचैन', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Sharp intellect / Ambitious / Irritable', labelHi: 'तीक्ष्ण बुद्धि / महत्वाकांक्षी / चिड़चिड़ा', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Calm / Steady / Resistant to change', labelHi: 'शांत / स्थिर / बदलाव से बचाव', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'memory',
    text: 'How is your memory?',
    textHi: 'आपकी याददाश्त कैसी है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Quick to learn / Quick to forget', labelHi: 'जल्दी सीखते / जल्दी भूलते', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Sharp / Accurate / Moderate retention', labelHi: 'तेज / सटीक / मध्यम स्मरण', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Slow to learn / Never forgets', labelHi: 'धीरे सीखते / कभी नहीं भूलते', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'financial',
    text: 'How do you handle finances?',
    textHi: 'आप पैसों को कैसे संभालते हैं?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Spend impulsively / Poor savings', labelHi: 'जल्दी खर्च / बचत कम', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Spend on quality / Planned expenses', labelHi: 'अच्छी चीज़ों पर / योजनाबद्ध', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Save & accumulate / Reluctant to spend', labelHi: 'बचत करते / खर्च में हिचक', doshaMaps: 'kapha' },
    ],
  },
  {
    id: 'speech',
    text: 'How is your speech pattern?',
    textHi: 'आपकी बोलने की शैली कैसी है?',
    type: 'single_choice',
    required: true,
    options: [
      { value: 'vata', label: 'Fast / Talkative / Erratic', labelHi: 'तेज / बातूनी / अनियमित', doshaMaps: 'vata' },
      { value: 'pitta', label: 'Sharp / Precise / Argumentative', labelHi: 'तेज / सटीक / बहस करने वाला', doshaMaps: 'pitta' },
      { value: 'kapha', label: 'Slow / Melodious / Soft', labelHi: 'धीमा / मधुर / कोमल', doshaMaps: 'kapha' },
    ],
  },
];
