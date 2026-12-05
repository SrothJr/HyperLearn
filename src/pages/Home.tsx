import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowRight, BatteryLow, BatteryMedium, BatteryFull, CalendarClock, Check, Pencil, RotateCcw, Sparkles, TrendingUp, Hammer, Headphones, Target } from 'lucide-react'
import { RadioGroup } from 'radix-ui'
import { Button, Card, Pill, Ring, Skeleton, Bar } from '../components/ui'
import { WhyThis } from '../components/WhyThis'
import { getNextStep } from '../mock/api'
import { COMPETENCIES, REVIEW_CARDS } from '../mock/data'
import { useProgress } from '../store/progress'
import { usePrefs } from '../store/prefs'
import { useT } from '../lib/i18n'
import { cn } from '../lib/cn'

type Step = Awaited<ReturnType<typeof getNextStep>>
type Energy = 'low' | 'ok' | 'high'

const ENERGY: { v: Energy; label: string; Icon: typeof BatteryLow }[] = [
  { v: 'low', label: 'Low', Icon: BatteryLow },
  { v: 'ok', label: 'Okay', Icon: BatteryMedium },
  { v: 'high', label: 'Ready to go', Icon: BatteryFull },
]

function useGreeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

export function Home() {
  const t = useT()
  const nav = useNavigate()
  const greet = useGreeting()
  const lang = usePrefs((s) => s.lang)
  const blockMinutes = usePrefs((s) => s.blockMinutes)
  const { name, weekly, comps, reviewsCleared, logAdaptation, setPlan } = useProgress()
  const [step, setStep] = useState<Step | null>(null)
  const [energy, setEnergy] = useState<Energy>('ok')
  const [showAlts, setShowAlts] = useState(false)
  const [editPlan, setEditPlan] = useState(false)
  const [planDraft, setPlanDraft] = useState(weekly.plan)

  useEffect(() => {
    getNextStep().then(setStep)
  }, [])

  const due = REVIEW_CARDS.filter((c) => !reviewsCleared.includes(c.id))
  const demonstrated = COMPETENCIES.filter((c) => ['demonstrated', 'verified'].includes(comps[c.id].state)).length

  // Energy check-in changes the recommendation, always with a reason (FR-4, FR-18)
  const rec =
    energy === 'low'
      ? { title: '5-minute review: 3 quick cards', minutes: 5, to: '/review', mode: 'Review', Icon: RotateCcw, note: 'Low energy is normal. A short review still counts and keeps what you learned fresh.' }
      : energy === 'high'
        ? { title: "Build: sum today's sales (practical task)", minutes: 25, to: '/build', mode: 'Build', Icon: Hammer, note: 'You have energy for hands-on work. Building with what you know is the fastest route to "demonstrated".' }
        : null

  return (
    <div>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-semibold text-muted">{lang === 'bn' ? t('greeting') : greet},</p>
          <h1 tabIndex={-1} data-page-title className="text-3xl font-bold sm:text-4xl">
            {name} 👋
          </h1>
          <p className="mt-2 text-lg text-muted">One step at a time. Here's the most useful thing to do next.</p>
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-muted">How much energy do you have right now?</legend>
          <RadioGroup.Root value={energy} onValueChange={(v) => setEnergy(v as Energy)} className="flex gap-2" aria-label="Energy level">
            {ENERGY.map((e) => (
              <RadioGroup.Item
                key={e.v}
                value={e.v}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-line bg-surface px-3 text-sm font-semibold data-[state=checked]:border-teal data-[state=checked]:bg-teal-soft data-[state=checked]:text-teal"
              >
                <e.Icon size={18} aria-hidden /> {e.label}
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </fieldset>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* NEXT STEP */}
        <section aria-labelledby="ns-h" aria-busy={!step}>
          <Card className="relative overflow-hidden border-2 border-primary/40 p-6 sm:p-8">
            <div className="decor pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-2xl" aria-hidden />
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="primary">
                <Sparkles size={14} aria-hidden /> <span id="ns-h">{t('nextStep')}</span>
              </Pill>
              {step && <Pill>{rec ? rec.minutes : blockMinutes} min · {rec ? rec.mode : 'Focus'}</Pill>}
            </div>
            {!step ? (
              <div className="mt-5 space-y-3">
                <Skeleton className="h-9 w-3/4" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-2/3" />
                <span className="sr-only" role="status">Finding your next step…</span>
              </div>
            ) : (
              <>
                <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{rec ? rec.title : step.title}</h2>
                <p className="mt-2 text-lg text-muted">
                  {rec
                    ? rec.note
                    : 'Warm-up, a short explanation in the format that suits you, three practice questions and a quick reflection.'}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => nav(rec ? rec.to : '/session')}>
                    {rec ? `Start ${rec.mode.toLowerCase()}` : t('start')} <ArrowRight size={20} aria-hidden />
                  </Button>
                  <Button size="lg" variant="secondary" onClick={() => setShowAlts((s) => !s)} aria-expanded={showAlts}>
                    {t('other')}
                  </Button>
                </div>
                {showAlts && (
                  <div className="mt-4 rounded-2xl border border-line p-3">
                    <p className="px-2 pb-2 text-sm font-semibold text-muted">Your choice always wins. Pick any of these:</p>
                    <ul className="grid gap-2 sm:grid-cols-3">
                      {step.alternatives.map((a) => {
                        const Icon = a.id === 'review' ? RotateCcw : a.id === 'build' ? Hammer : Headphones
                        return (
                          <li key={a.id}>
                            <button
                              onClick={() => {
                                logAdaptation({ title: `Chose "${a.title}" instead of the recommendation`, reason: 'Learner override', evidence: ['Recommendation: Loops focus block'], accepted: false })
                                nav(a.id === 'review' ? '/review' : a.id === 'build' ? '/build' : '/session?mode=listen')
                              }}
                              className="flex h-full w-full flex-col items-start gap-1 rounded-xl border-2 border-line p-3 text-left hover:border-primary"
                            >
                              <Icon size={18} className="text-primary" aria-hidden />
                              <span className="font-semibold">{a.title}</span>
                              <span className="text-sm text-muted">{a.minutes} min</span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
                <div className="mt-5">
                  <WhyThis
                    reason={rec ? rec.note + ' You told us your energy is ' + (energy === 'low' ? 'low' : 'high') + ' right now.' : step.reason}
                    evidence={rec ? ['Energy check-in: ' + (energy === 'low' ? 'Low' : 'Ready to go'), ...step.evidence.slice(0, 1)] : step.evidence}
                    benefit={step.benefit}
                  />
                </div>
              </>
            )}
          </Card>

          {/* PATH PREVIEW */}
          <Card className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Junior Automation Developer</h2>
              <Link to="/path" className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">
                See full path <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <ol className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {COMPETENCIES.map((c) => {
                const s = comps[c.id]
                const done = s.state === 'demonstrated' || s.state === 'verified'
                const current = s.state === 'attempted' || s.state === 'ready'
                return (
                  <li key={c.id} className="text-center">
                    <span
                      className={cn(
                        'mx-auto flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold',
                        done ? 'bg-teal text-white' : current ? 'bg-primary text-on-primary ring-4 ring-primary/25' : 'bg-surface-2 text-muted',
                      )}
                    >
                      {done ? <Check size={20} aria-hidden /> : Math.round(s.mastery * 100) + '%'}
                    </span>
                    <span className="mt-2 block text-sm font-semibold">{c.short}</span>
                    <span className="sr-only">{done ? 'demonstrated' : current ? 'in progress' : 'not started'}</span>
                  </li>
                )
              })}
            </ol>
            <p className="mt-4 text-sm text-muted">
              {demonstrated} of {COMPETENCIES.length} skills demonstrated · <TrendingUp size={14} className="inline" aria-hidden /> Loops appear in 64% of junior postings
            </p>
          </Card>
        </section>

        {/* SIDE COLUMN */}
        <aside className="space-y-6" aria-label="This week">
          <Card>
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Target size={20} className="text-teal" aria-hidden /> {t('weekGoal')}
            </h2>
            <div className="mt-4 flex items-center gap-5">
              <div className="relative">
                <Ring value={weekly.blocksDone / weekly.blocksGoal} size={88} stroke={10} label={`${weekly.blocksDone} of ${weekly.blocksGoal} focus blocks done`} />
                <span className="absolute inset-0 flex items-center justify-center font-display text-xl font-bold" aria-hidden>
                  {weekly.blocksDone}/{weekly.blocksGoal}
                </span>
              </div>
              <div>
                <p className="font-semibold">Focus blocks</p>
                <p className="text-sm text-muted">{Math.max(0, weekly.blocksGoal - weekly.blocksDone)} to go. Missed days are fine.</p>
                <p className="mt-2 font-semibold">Reviews: {weekly.reviewsDone}/{weekly.reviewsGoal}</p>
              </div>
            </div>
            <div className="mt-5 rounded-2xl bg-surface-2 p-4">
              <p className="flex items-center gap-2 text-sm font-bold text-muted">
                <CalendarClock size={16} aria-hidden /> My plan (when, where, how long)
              </p>
              {editPlan ? (
                <form
                  className="mt-2 flex flex-col gap-2"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setPlan(planDraft)
                    setEditPlan(false)
                  }}
                >
                  <label htmlFor="plan" className="sr-only">Your study plan</label>
                  <input id="plan" value={planDraft} onChange={(e) => setPlanDraft(e.target.value)} className="min-h-11 rounded-xl border-2 border-line bg-surface px-3" autoFocus />
                  <Button size="sm" type="submit">Save plan</Button>
                </form>
              ) : (
                <div className="mt-1 flex items-start justify-between gap-2">
                  <p className="font-semibold">{weekly.plan}</p>
                  <Button variant="ghost" size="sm" className="w-10 shrink-0 px-0" aria-label="Edit plan" onClick={() => setEditPlan(true)}>
                    <Pencil size={16} aria-hidden />
                  </Button>
                </div>
              )}
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <RotateCcw size={20} className="text-amber" aria-hidden /> {t('dueReview')}
              </h2>
              <Pill tone="amber">{due.length} cards</Pill>
            </div>
            {due.length ? (
              <>
                <ul className="mt-3 space-y-2">
                  {due.slice(0, 3).map((c) => (
                    <li key={c.id} className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-semibold">{COMPETENCIES.find((x) => x.id === c.comp)?.short} · {c.type}</span>
                      <span className="text-muted">{c.recall}% recall</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-muted">Scheduled just before you'd likely forget. About 5 minutes.</p>
                <Button variant="soft" className="mt-4 w-full" onClick={() => nav('/review')}>
                  Start review
                </Button>
              </>
            ) : (
              <p className="mt-3 text-muted">All caught up. Nice work. 🎉</p>
            )}
          </Card>

          <Card>
            <h2 className="text-xl font-bold">Confidence check</h2>
            <p className="mt-1 text-sm text-muted">How well your confidence matches your results lately.</p>
            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-sm font-semibold"><span>Confidence</span><span>72%</span></div>
                <Bar value={0.72} label="Average confidence 72%" tone="amber" />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-sm font-semibold"><span>Accuracy</span><span>68%</span></div>
                <Bar value={0.68} label="Average accuracy 68%" tone="teal" />
              </div>
            </div>
            <p className="mt-3 text-sm text-muted">Well calibrated: you know what you know.</p>
          </Card>
        </aside>
      </div>
    </div>
  )
}
