import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { Clapperboard, X } from 'lucide-react'
import { useProgress } from '../store/progress'
import { usePrefs } from '../store/prefs'
import { Button } from './ui'

const SCENES = [
  { label: '1 · Landing', to: '/' },
  { label: '2 · Pick goal & onboarding', to: '/start', reset: true },
  { label: '3 · Home: next step + why', to: '/home', onboard: true },
  { label: '4 · Focus session', to: '/session', onboard: true },
  { label: '5 · Struggle → adaptation', to: '/session?demo=struggle', onboard: true },
  { label: '6 · Build: speech-to-code', to: '/build', onboard: true },
  { label: '7 · Progress & evidence', to: '/progress', onboard: true },
  { label: '8 · Mentor dashboard', to: '/mentor', onboard: true },
  { label: '9 · Verify a credential', to: '/verify/hl-loops-7f3a', onboard: true },
]

/**
 * Presenter helper for the 5-minute demo (PRD §14.3).
 * Toggle with Shift + D, or the small button in the corner.
 */
export function DemoDirector() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(() => sessionStorage.getItem('hl-demo-hidden') === '1')
  const nav = useNavigate()
  const { onboarded, completeOnboarding, resetAll, setGoal } = useProgress()
  const resetPrefs = usePrefs((s) => s.reset)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key.toLowerCase() === 'd' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || (e.target as HTMLElement)?.isContentEditable)) {
        setHidden(false)
        sessionStorage.removeItem('hl-demo-hidden')
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (hidden && !open) return null

  const go = (s: (typeof SCENES)[number]) => {
    if (s.reset) resetAll()
    if (s.onboard && !onboarded) {
      setGoal('automation')
      completeOnboarding({ basics: 0.88, conditions: 0.82, loops: 0.42, functions: 0.2, files: 0, automation: 0 })
    }
    setOpen(false)
    nav(s.to)
  }

  return (
    <div className="fixed bottom-4 left-4 z-30 print:hidden">
      {open ? (
        <div role="dialog" aria-label="Demo guide" className="w-72 rounded-2xl border border-line bg-surface p-4 shadow-2xl">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-bold">Demo guide</p>
            <Button variant="ghost" size="sm" className="w-10 px-0" aria-label="Close demo guide" onClick={() => setOpen(false)}>
              <X size={18} aria-hidden />
            </Button>
          </div>
          <p className="mb-3 text-sm text-muted">Jump to any scene of the 5-minute walkthrough. Shift + D toggles this.</p>
          <ul className="flex flex-col gap-1">
            {SCENES.map((s) => (
              <li key={s.to}>
                <button onClick={() => go(s)} className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-primary-soft hover:text-primary">
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2 border-t border-line pt-3">
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                resetAll()
                resetPrefs()
                setOpen(false)
                nav('/')
              }}
            >
              Reset demo
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                sessionStorage.setItem('hl-demo-hidden', '1')
                setHidden(true)
                setOpen(false)
              }}
            >
              Hide
            </Button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-semibold text-muted shadow-card hover:text-primary"
          aria-label="Open demo guide (Shift + D)"
        >
          <Clapperboard size={16} aria-hidden /> Demo
        </button>
      )}
    </div>
  )
}
