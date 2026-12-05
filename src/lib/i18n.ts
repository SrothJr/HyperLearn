import { usePrefs } from '../store/prefs'

/** Minimal bilingual dictionary (Bangla-first is the long-term goal, FR-21). */
const dict = {
  home: { en: 'Home', bn: 'হোম' },
  path: { en: 'My path', bn: 'আমার পথ' },
  review: { en: 'Review', bn: 'রিভিউ' },
  build: { en: 'Build', bn: 'বিল্ড' },
  progress: { en: 'Progress', bn: 'অগ্রগতি' },
  portfolio: { en: 'Portfolio', bn: 'পোর্টফোলিও' },
  interview: { en: 'Interview', bn: 'ইন্টারভিউ' },
  mentor: { en: 'Mentor view', bn: 'মেন্টর ভিউ' },
  data: { en: 'My data', bn: 'আমার ডেটা' },
  display: { en: 'Display & support', bn: 'প্রদর্শন ও সহায়তা' },
  skip: { en: 'Skip to main content', bn: 'মূল বিষয়বস্তুতে যান' },
  nextStep: { en: 'Your next step', bn: 'আপনার পরবর্তী ধাপ' },
  why: { en: 'Why this?', bn: 'কেন এটি?' },
  start: { en: 'Start focus block', bn: 'ফোকাস ব্লক শুরু করুন' },
  other: { en: 'Choose something else', bn: 'অন্য কিছু বেছে নিন' },
  greeting: { en: 'Good evening', bn: 'শুভ সন্ধ্যা' },
  weekGoal: { en: 'This week', bn: 'এই সপ্তাহ' },
  dueReview: { en: 'Due for review', bn: 'রিভিউ বাকি' },
  heroA: { en: 'Learn your way.', bn: 'আপনার মতো করে শিখুন।' },
  heroB: { en: 'Prove it for real.', bn: 'বাস্তবে প্রমাণ করুন।' },
  heroSub: {
    en: 'HyperLearn adapts every lesson to the evidence of how you learn, explains every change, and turns practice into job-ready proof of skill.',
    bn: 'HyperLearn আপনার শেখার প্রমাণ দেখে প্রতিটি পাঠ মানিয়ে নেয়, প্রতিটি পরিবর্তনের কারণ জানায় এবং অনুশীলনকে চাকরির উপযোগী দক্ষতার প্রমাণে পরিণত করে।',
  },
  tryDemo: { en: 'Start learning, free', bn: 'বিনামূল্যে শেখা শুরু করুন' },
  mentorDemo: { en: 'See the mentor view', bn: 'মেন্টর ভিউ দেখুন' },
  exit: { en: 'Exit session', bn: 'সেশন থেকে বের হন' },
  continue: { en: 'Continue', bn: 'চালিয়ে যান' },
  check: { en: 'Check answer', bn: 'উত্তর যাচাই করুন' },
  hint: { en: 'I need a hint', bn: 'একটি ইঙ্গিত দরকার' },
  readAloud: { en: 'Read aloud', bn: 'জোরে পড়ুন' },
} as const

export type Key = keyof typeof dict

export function useT() {
  const lang = usePrefs((s) => s.lang)
  return (k: Key) => dict[k][lang]
}
