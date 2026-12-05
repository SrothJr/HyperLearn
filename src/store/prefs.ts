import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'contrast'
export type FontChoice = 'atkinson' | 'lexend' | 'dyslexic' | 'system'
export type Lang = 'en' | 'bn'

/**
 * Learner-controlled support preferences (FR-2).
 * Stored separately from inferred learning evidence (see progress store) —
 * a preference is never treated as evidence of a condition.
 */
export interface Prefs {
  lang: Lang
  theme: Theme
  font: FontChoice
  scale: number // 1 = 100%
  leading: number
  reducedMotion: boolean
  calmDensity: boolean
  readAloud: boolean
  ttsRate: number
  captions: boolean
  speechInput: boolean
  keyboardFirst: boolean
  showTimer: boolean
  blockMinutes: number
  breakEvery: number
  nudges: 'off' | 'gentle' | 'normal'
  examplesFirst: boolean
  sessionsPerWeek: number
  set: (p: Partial<Omit<Prefs, 'set' | 'reset'>>) => void
  reset: () => void
}

const defaults = {
  lang: 'en' as Lang,
  theme: 'light' as Theme,
  font: 'atkinson' as FontChoice,
  scale: 1,
  leading: 1.6,
  reducedMotion: false,
  calmDensity: false,
  readAloud: false,
  ttsRate: 1,
  captions: true,
  speechInput: false,
  keyboardFirst: false,
  showTimer: true,
  blockMinutes: 20,
  breakEvery: 1,
  nudges: 'gentle' as const,
  examplesFirst: true,
  sessionsPerWeek: 4,
}

export const usePrefs = create<Prefs>()(
  persist(
    (set) => ({
      ...defaults,
      set: (p) => set(p),
      reset: () => set(defaults),
    }),
    { name: 'hl-prefs' },
  ),
)

export function applyPrefsToDocument(p: Prefs) {
  const el = document.documentElement
  el.dataset.theme = p.theme
  el.dataset.font = p.font
  el.dataset.motion = p.reducedMotion ? 'reduced' : 'full'
  el.dataset.density = p.calmDensity ? 'calm' : 'normal'
  el.lang = p.lang === 'bn' ? 'bn' : 'en'
  el.style.setProperty('--scale', String(p.scale))
  el.style.setProperty('--leading', String(p.leading))
}
