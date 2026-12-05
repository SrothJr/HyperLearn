import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { COMPETENCIES } from '../mock/data'

export type CompState = 'locked' | 'ready' | 'attempted' | 'demonstrated' | 'verified'
export type Authorship = 'learner' | 'ai-suggestion' | 'ai-generated' | 'learner-edited-ai' | 'verified'

export interface AdaptationEvent {
  id: string
  at: number
  title: string
  reason: string
  evidence: string[]
  accepted: boolean | null
}

export interface ProgressState {
  onboarded: boolean
  goalId: string | null
  name: string
  comps: Record<string, { state: CompState; mastery: number; confidence: number; aiAssisted?: boolean }>
  adaptations: AdaptationEvent[]
  weekly: { blocksDone: number; blocksGoal: number; reviewsDone: number; reviewsGoal: number; plan: string }
  reflections: { at: number; text: string }[]
  reviewsCleared: string[]
  focusMinutes: number
  setGoal: (id: string) => void
  completeOnboarding: (placement: Record<string, number>) => void
  updateComp: (id: string, patch: Partial<ProgressState['comps'][string]>) => void
  logAdaptation: (e: Omit<AdaptationEvent, 'id' | 'at'>) => string
  resolveAdaptation: (id: string, accepted: boolean) => void
  addBlock: (minutes: number) => void
  addReflection: (text: string) => void
  clearReview: (id: string) => void
  setPlan: (plan: string, goal?: number) => void
  setName: (n: string) => void
  resetAll: () => void
}

function initialComps(): ProgressState['comps'] {
  const out: ProgressState['comps'] = {}
  COMPETENCIES.forEach((c, i) => {
    out[c.id] = { state: i === 0 ? 'ready' : 'locked', mastery: 0, confidence: 0 }
  })
  return out
}

const fresh = () => ({
  onboarded: false,
  goalId: null as string | null,
  name: 'Nadia',
  comps: initialComps(),
  adaptations: [] as AdaptationEvent[],
  weekly: { blocksDone: 1, blocksGoal: 4, reviewsDone: 0, reviewsGoal: 2, plan: 'Weekdays after class, 8:30 pm, at my desk, 20 minutes' },
  reflections: [] as { at: number; text: string }[],
  reviewsCleared: [] as string[],
  focusMinutes: 20,
})

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...fresh(),
      setGoal: (id) => set({ goalId: id }),
      completeOnboarding: (placement) =>
        set((s) => {
          const comps = { ...s.comps }
          // Placement: python basics already demonstrated, variables attempted, loops next
          COMPETENCIES.forEach((c) => {
            const m = placement[c.id] ?? 0
            comps[c.id] = {
              state: m >= 0.8 ? 'demonstrated' : m >= 0.4 ? 'attempted' : 'locked',
              mastery: m,
              confidence: Math.min(1, m + 0.1),
            }
          })
          // the first not-yet-demonstrated competency becomes ready
          const next = COMPETENCIES.find((c) => comps[c.id].state !== 'demonstrated')
          if (next && comps[next.id].state === 'locked') comps[next.id].state = 'ready'
          return { onboarded: true, comps }
        }),
      updateComp: (id, patch) => set((s) => ({ comps: { ...s.comps, [id]: { ...s.comps[id], ...patch } } })),
      logAdaptation: (e) => {
        const id = Math.random().toString(36).slice(2, 9)
        set((s) => ({ adaptations: [{ ...e, id, at: Date.now() }, ...s.adaptations] }))
        return id
      },
      resolveAdaptation: (id, accepted) =>
        set((s) => ({ adaptations: s.adaptations.map((a) => (a.id === id ? { ...a, accepted } : a)) })),
      addBlock: (minutes) =>
        set((s) => ({ weekly: { ...s.weekly, blocksDone: s.weekly.blocksDone + 1 }, focusMinutes: s.focusMinutes + minutes })),
      addReflection: (text) => set((s) => ({ reflections: [{ at: Date.now(), text }, ...s.reflections] })),
      clearReview: (id) =>
        set((s) => ({
          reviewsCleared: [...s.reviewsCleared, id],
          weekly: { ...s.weekly, reviewsDone: s.weekly.reviewsDone + 1 },
        })),
      setPlan: (plan, goal) => set((s) => ({ weekly: { ...s.weekly, plan, blocksGoal: goal ?? s.weekly.blocksGoal } })),
      setName: (name) => set({ name }),
      resetAll: () => set(fresh()),
    }),
    { name: 'hl-progress' },
  ),
)
