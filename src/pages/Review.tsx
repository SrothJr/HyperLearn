import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Clock, Eye, Info, Shuffle } from 'lucide-react'
import { Button, Card, Code, PageHeader, Pill } from '../components/ui'
import { COMPETENCIES, REVIEW_CARDS } from '../mock/data'
import { useProgress } from '../store/progress'

const RATINGS = [
  { v: 'again', label: 'Forgot', next: '10 min', tone: 'danger' as const },
  { v: 'hard', label: 'Hard', next: '1 day', tone: 'amber' as const },
  { v: 'good', label: 'Good', next: '3 days', tone: 'primary' as const },
  { v: 'easy', label: 'Easy', next: '8 days', tone: 'success' as const },
]

/** Spaced, interleaved review (FR-11). Intervals shown are FSRS-style estimates. */
export function Review() {
  const nav = useNavigate()
  const { reviewsCleared, clearReview } = useProgress()
  const queue = REVIEW_CARDS.filter((c) => !reviewsCleared.includes(c.id))
  const [shown, setShown] = useState(false)
  const [deferred, setDeferred] = useState<string[]>([])
  const [answer, setAnswer] = useState('')
  const active = queue.filter((c) => !deferred.includes(c.id))
  const card = active[0]
  const doneCount = REVIEW_CARDS.length - queue.length

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="Review mode" title="Spaced review">
        Short retrieval, timed for just before you'd forget. Problem types are mixed on purpose; it makes the skill stick.
      </PageHeader>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Pill tone="amber"><Clock size={14} aria-hidden /> ~{Math.max(1, active.length * 1.5)} min</Pill>
        <Pill><Shuffle size={14} aria-hidden /> Interleaved: 3 skills</Pill>
        <Pill tone="teal">{doneCount} of {REVIEW_CARDS.length} done</Pill>
      </div>

      <AnimatePresence mode="wait">
        {card ? (
          <motion.div key={card.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.22 }}>
            <Card className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Pill tone="primary">{COMPETENCIES.find((c) => c.id === card.comp)?.short} · {card.type}</Pill>
                <span className="flex items-center gap-1 text-sm text-muted">
                  <Info size={14} aria-hidden /> Due because: {card.due} · predicted recall {card.recall}%
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-bold">{card.prompt}</h2>
              {card.code && <Code className="mt-4 text-lg">{card.code}</Code>}

              {!shown ? (
                <>
                  <label htmlFor="rv" className="mt-6 block font-semibold">Your answer <span className="font-normal text-muted">(optional: just thinking it counts too)</span></label>
                  <input id="rv" value={answer} onChange={(e) => setAnswer(e.target.value)} className="mt-2 min-h-12 w-full rounded-xl border-2 border-line bg-surface px-4 text-lg" />
                  <div className="mt-6 flex flex-wrap justify-between gap-3">
                    <Button variant="ghost" onClick={() => setDeferred((d) => [...d, card.id])}>
                      Not now, defer to tomorrow
                    </Button>
                    <Button size="lg" onClick={() => setShown(true)}>
                      <Eye size={20} aria-hidden /> Show answer
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="mt-6 rounded-2xl bg-teal-soft p-5" role="status">
                    <p className="text-sm font-bold uppercase tracking-wide text-teal">Answer</p>
                    <p className="mt-1 text-lg">{card.answer}</p>
                    {answer && <p className="mt-2 text-sm text-muted">You wrote: “{answer}”</p>}
                  </div>
                  <fieldset className="mt-6">
                    <legend className="mb-3 font-semibold">How well did you remember?</legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {RATINGS.map((r) => (
                        <Button
                          key={r.v}
                          variant="secondary"
                          className="h-auto flex-col py-3"
                          onClick={() => {
                            clearReview(card.id)
                            setShown(false)
                            setAnswer('')
                          }}
                        >
                          <span>{r.label}</span>
                          <span className="text-xs font-normal text-muted">next in {r.next}</span>
                        </Button>
                      ))}
                    </div>
                  </fieldset>
                </>
              )}
            </Card>
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="p-8 text-center">
              <p className="text-5xl" aria-hidden>🌱</p>
              <h2 className="mt-4 text-2xl font-bold">{deferred.length ? 'Done for now' : 'All caught up'}</h2>
              <p className="mt-2 text-muted">
                {deferred.length ? `${deferred.length} card${deferred.length > 1 ? 's' : ''} moved to tomorrow. No penalty.` : 'Your next reviews are scheduled. We\'ll let you know (gently).'}
              </p>
              <Button size="lg" className="mt-6" onClick={() => nav('/home')}>
                Back to home <ArrowRight size={20} aria-hidden />
              </Button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
