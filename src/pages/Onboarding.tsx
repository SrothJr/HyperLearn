import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Clock, Lock, TrendingUp, Sparkles, Info, Briefcase } from 'lucide-react'
import { RadioGroup } from 'radix-ui'
import { A11yPanel, PrefSwitch, Segmented } from '../components/A11yPanel'
import { Button, Code, Logo, Pill, Bar } from '../components/ui'
import { Choices, Confidence } from '../components/Question'
import { COMPETENCIES, DEMAND_SNAPSHOT, DIAGNOSTIC, GOALS } from '../mock/data'
import { scoreDiagnostic, delay } from '../mock/api'
import { usePrefs } from '../store/prefs'
import { useProgress } from '../store/progress'
import { cn } from '../lib/cn'

const STEPS = ['Your goal', 'How you like to learn', 'Quick check', 'Your path']

function StepHeader({ step, onBack }: { step: number; onBack?: () => void }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-6 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <Link to="/" aria-label="HyperLearn home">
          <Logo />
        </Link>
        <A11yPanel compactTrigger />
      </div>
      <nav aria-label="Onboarding progress" className="mt-8">
        <ol className="flex gap-2">
          {STEPS.map((s, i) => (
            <li key={s} className="flex-1" aria-current={i === step ? 'step' : undefined}>
              <div className={cn('h-2 rounded-full transition-colors', i <= step ? 'bg-primary' : 'bg-line')} />
              <span className={cn('mt-2 hidden text-sm font-semibold sm:block', i === step ? 'text-ink' : 'text-muted')}>{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-sm text-muted sm:hidden">
          Step {step + 1} of {STEPS.length}: {STEPS[step]}
        </p>
      </nav>
      {onBack && (
        <Button variant="ghost" size="sm" onClick={onBack} className="mt-4 -ml-2">
          <ArrowLeft size={18} aria-hidden /> Back
        </Button>
      )}
    </div>
  )
}

function Fade({ k, children }: { k: string | number; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div key={k} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

/* ---------------- Step 1: goal ---------------- */
function GoalStep({ onNext }: { onNext: () => void }) {
  const { goalId, setGoal } = useProgress()
  const lang = usePrefs((s) => s.lang)
  return (
    <section aria-labelledby="g-h">
      <h1 id="g-h" tabIndex={-1} data-page-title className="text-3xl font-bold sm:text-4xl">
        What do you want to be able to do?
      </h1>
      <p className="mt-3 text-lg text-muted">Pick a career outcome. You can change it any time without losing what you've earned.</p>
      <RadioGroup.Root value={goalId ?? ''} onValueChange={setGoal} aria-label="Career goal" className="mt-8 grid gap-4 sm:grid-cols-2">
        {GOALS.map((g) => (
          <RadioGroup.Item
            key={g.id}
            value={g.id}
            disabled={!g.available}
            className={cn(
              'relative flex h-full flex-col rounded-3xl border-2 bg-surface p-5 text-left transition-all',
              'data-[state=checked]:border-primary data-[state=checked]:bg-primary-soft data-[state=checked]:shadow-lg',
              g.available ? 'border-line hover:border-primary/60' : 'cursor-not-allowed border-dashed border-line opacity-70',
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-3xl" aria-hidden>{g.emoji}</span>
              {g.available ? (
                <Pill tone="teal">
                  <TrendingUp size={14} aria-hidden /> In {g.demand}% of postings
                </Pill>
              ) : (
                <Pill>
                  <Lock size={14} aria-hidden /> Coming in pilot
                </Pill>
              )}
            </div>
            <span className="mt-3 text-xl font-bold">{g.title}</span>
            {lang === 'bn' && <span className="text-muted">{g.bn}</span>}
            <span className="mt-1 text-muted">{g.blurb}</span>
            <span className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-muted">
              <span className="inline-flex items-center gap-1"><Clock size={14} aria-hidden /> ~{g.weeks} weeks at {g.hoursPerWeek} h/week</span>
              <span className="inline-flex items-center gap-1"><Briefcase size={14} aria-hidden /> {g.roles.length} roles</span>
            </span>
            <span aria-hidden className="absolute right-4 bottom-4 hidden h-7 w-7 items-center justify-center rounded-full bg-primary text-on-primary [[data-state=checked]_&]:flex">
              <Check size={16} />
            </span>
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
      <p className="mt-4 flex items-center gap-2 text-sm text-muted">
        <Info size={16} aria-hidden /> {DEMAND_SNAPSHOT}
      </p>
      <div className="mt-8 flex justify-end">
        <Button size="lg" disabled={!goalId} onClick={onNext}>
          Continue <ArrowRight size={20} aria-hidden />
        </Button>
      </div>
    </section>
  )
}

/* ---------------- Step 2: preferences ---------------- */
function PrefStep({ onNext }: { onNext: () => void }) {
  const p = usePrefs()
  const { name, setName } = useProgress()
  return (
    <section aria-labelledby="p-h">
      <h1 id="p-h" tabIndex={-1} data-page-title className="text-3xl font-bold sm:text-4xl">
        How do you like to learn?
      </h1>
      <p className="mt-3 text-lg text-muted">
        These are preferences, not a diagnosis. Everything is free and you can change it any time, even in the middle of a lesson.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-surface p-5">
          <h2 className="text-lg font-bold">Your time</h2>
          <label htmlFor="nm" className="mt-3 block font-semibold">What should we call you?</label>
          <input
            id="nm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="given-name"
            className="mt-2 min-h-12 w-full rounded-xl border-2 border-line bg-surface px-4 text-lg"
          />
          <Segmented<string>
            label="Focus block length"
            value={String(p.blockMinutes)}
            onChange={(v) => p.set({ blockMinutes: Number(v) })}
            options={[
              { value: '10', label: '10 min' },
              { value: '15', label: '15 min' },
              { value: '20', label: '20 min' },
              { value: '25', label: '25 min' },
            ]}
          />
          <Segmented<string>
            label="Sessions per week"
            value={String(p.sessionsPerWeek)}
            onChange={(v) => p.set({ sessionsPerWeek: Number(v) })}
            options={[
              { value: '2', label: '2' },
              { value: '3', label: '3' },
              { value: '4', label: '4' },
              { value: '6', label: '6+' },
            ]}
          />
          <Segmented<'ex' | 'try'>
            label="When something is new, I prefer…"
            value={p.examplesFirst ? 'ex' : 'try'}
            onChange={(v) => p.set({ examplesFirst: v === 'ex' })}
            options={[
              { value: 'ex', label: 'See an example first' },
              { value: 'try', label: 'Try it myself first' },
            ]}
          />
        </div>
        <div className="rounded-3xl border border-line bg-surface p-5">
          <h2 className="text-lg font-bold">Your support</h2>
          <div className="divide-y divide-line">
            <Segmented<'en' | 'bn'>
              label="Language / ভাষা"
              value={p.lang}
              onChange={(lang) => p.set({ lang })}
              options={[
                { value: 'en', label: 'English' },
                { value: 'bn', label: 'বাংলা' },
              ]}
            />
            <PrefSwitch id="o-ra" label="Read lessons aloud" hint="Listen with highlighted text" checked={p.readAloud} onChange={(readAloud) => p.set({ readAloud })} />
            <PrefSwitch id="o-sp" label="Speak my answers" hint="Use your voice instead of typing" checked={p.speechInput} onChange={(speechInput) => p.set({ speechInput })} />
            <PrefSwitch id="o-cd" label="Calmer screens" hint="Less decoration, fewer colours" checked={p.calmDensity} onChange={(calmDensity) => p.set({ calmDensity })} />
            <PrefSwitch id="o-rm" label="Reduce motion" checked={p.reducedMotion} onChange={(reducedMotion) => p.set({ reducedMotion })} />
            <PrefSwitch id="o-cap" label="Captions on videos" checked={p.captions} onChange={(captions) => p.set({ captions })} />
          </div>
          <p className="mt-2 text-sm text-muted">More options (fonts, text size, contrast) live in the Display & support panel at the top.</p>
        </div>
      </div>
      <div className="mt-8 flex justify-end">
        <Button size="lg" onClick={onNext}>
          Continue <ArrowRight size={20} aria-hidden />
        </Button>
      </div>
    </section>
  )
}

/* ---------------- Step 3: diagnostic ---------------- */
function DiagnosticStep({ onDone }: { onDone: (answers: Record<string, { correct: boolean; confidence: number }>) => void }) {
  const [i, setI] = useState(-1)
  const [choice, setChoice] = useState<number | null>(null)
  const [conf, setConf] = useState(0)
  const [answers, setAnswers] = useState<Record<string, { correct: boolean; confidence: number }>>({})

  if (i === -1)
    return (
      <section aria-labelledby="d-h" className="text-center">
        <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-teal-soft text-3xl" aria-hidden>
          🧭
        </div>
        <h1 id="d-h" tabIndex={-1} data-page-title className="text-3xl font-bold sm:text-4xl">
          A quick, low-stakes check
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-lg text-muted">
          5 short questions so you don't repeat what you already know. It's not a test of intelligence and there's no timer. "Not sure" is a perfectly good answer.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={() => setI(0)}>
            Start the check <ArrowRight size={20} aria-hidden />
          </Button>
          <Button size="lg" variant="secondary" onClick={() => onDone({})}>
            Skip: start from the beginning
          </Button>
        </div>
      </section>
    )

  const q = DIAGNOSTIC[i]
  const next = (skip = false) => {
    const a = { ...answers, [q.id]: { correct: !skip && choice === q.answer, confidence: skip ? 1 : conf || 3 } }
    setAnswers(a)
    setChoice(null)
    setConf(0)
    if (i + 1 < DIAGNOSTIC.length) setI(i + 1)
    else onDone(a)
  }

  return (
    <section aria-labelledby="dq-h">
      <p className="text-sm font-bold uppercase tracking-wider text-primary" aria-live="polite">
        Question {i + 1} of {DIAGNOSTIC.length}
      </p>
      <Fade k={q.id}>
        <h1 id="dq-h" tabIndex={-1} data-page-title className="mt-2 text-2xl font-bold sm:text-3xl">
          {q.prompt}
        </h1>
        {q.code && <Code className="mt-5 text-lg">{q.code}</Code>}
        <div className="mt-6">
          <Choices name={q.prompt} options={q.options} value={choice} onChange={setChoice} mono={!!q.code || q.comp !== 'basics'} />
        </div>
        <div className="mt-6">
          <Confidence value={conf} onChange={setConf} />
        </div>
      </Fade>
      <div className="mt-8 flex flex-wrap justify-between gap-3">
        <Button variant="ghost" onClick={() => next(true)}>
          I'm not sure, skip
        </Button>
        <Button size="lg" disabled={choice === null} onClick={() => next()}>
          {i + 1 < DIAGNOSTIC.length ? 'Next question' : 'Finish'} <ArrowRight size={20} aria-hidden />
        </Button>
      </div>
    </section>
  )
}

/* ---------------- Step 4: analysing + path reveal ---------------- */
const ANALYSIS = ['Scoring your answers', 'Weighing your confidence ratings', 'Mapping to the competency graph', 'Choosing where to start']

function PathStep({ answers }: { answers: Record<string, { correct: boolean; confidence: number }> }) {
  const [phase, setPhase] = useState(0)
  const [done, setDone] = useState(false)
  const { completeOnboarding, comps, name } = useProgress()
  const nav = useNavigate()

  useEffect(() => {
    let alive = true
    ;(async () => {
      const scoring = scoreDiagnostic(answers)
      for (let k = 1; k <= ANALYSIS.length; k++) {
        await delay(550)
        if (alive) setPhase(k)
      }
      const placement = await scoring
      if (!alive) return
      completeOnboarding(placement)
      setDone(true)
    })()
    return () => {
      alive = false
    }
  }, [answers, completeOnboarding])

  if (!done)
    return (
      <section aria-labelledby="an-h" className="mx-auto max-w-md">
        <h1 id="an-h" tabIndex={-1} data-page-title className="text-center text-3xl font-bold">
          Building your path…
        </h1>
        <ul className="mt-8 space-y-3" aria-live="polite">
          {ANALYSIS.map((a, k) => (
            <li key={a} className={cn('flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-opacity', k > phase && 'opacity-40')}>
              {k < phase ? (
                <Check className="text-success" aria-label="done" />
              ) : k === phase ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-label="in progress" />
              ) : (
                <span className="h-5 w-5 rounded-full border-2 border-line" aria-hidden />
              )}
              <span className="font-semibold">{a}</span>
            </li>
          ))}
        </ul>
      </section>
    )

  return (
    <section aria-labelledby="pr-h">
      <Pill tone="teal">
        <Sparkles size={14} aria-hidden /> Path ready in under 3 minutes
      </Pill>
      <h1 id="pr-h" tabIndex={-1} data-page-title className="mt-3 text-3xl font-bold sm:text-4xl">
        {name}, here's your path to Junior Automation Developer
      </h1>
      <p className="mt-3 text-lg text-muted">
        You already know the basics, so we'll skip ahead. You start at <strong className="text-ink">Loops</strong>, because it unlocks the next three skills.
      </p>
      <ol className="mt-8 space-y-3">
        {COMPETENCIES.map((c, k) => {
          const s = comps[c.id]
          const isStart = s.state === 'ready' || (s.state === 'attempted' && c.id === 'loops')
          return (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: k * 0.08 }}
              className={cn('flex items-center gap-4 rounded-2xl border-2 bg-surface p-4', isStart ? 'border-primary shadow-lg' : 'border-line')}
            >
              <span
                className={cn(
                  'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold',
                  s.state === 'demonstrated' ? 'bg-teal text-white' : isStart ? 'bg-primary text-on-primary' : 'bg-surface-2 text-muted',
                )}
              >
                {s.state === 'demonstrated' ? <Check size={20} aria-label="Already demonstrated" /> : k + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold">{c.title}</p>
                <p className="text-sm text-muted">
                  {s.state === 'demonstrated' ? 'Skipped: you showed this already' : isStart ? 'Start here' : c.why}
                </p>
              </div>
              <div className="hidden w-32 sm:block">
                <Bar value={s.mastery} label={`${c.title} estimated mastery`} tone={s.state === 'demonstrated' ? 'teal' : 'primary'} />
              </div>
            </motion.li>
          )
        })}
      </ol>
      <p className="mt-4 text-sm text-muted">
        Bars show current mastery estimates. They update with every attempt and fade without practice; they are never a permanent verdict.
      </p>
      <div className="mt-8 flex flex-wrap justify-end gap-3">
        <Button size="lg" onClick={() => nav('/home')}>
          Go to my dashboard <ArrowRight size={20} aria-hidden />
        </Button>
      </div>
    </section>
  )
}

export function Onboarding() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, { correct: boolean; confidence: number }> | null>(null)

  useEffect(() => {
    requestAnimationFrame(() => document.querySelector<HTMLElement>('[data-page-title]')?.focus())
  }, [step])

  return (
    <div className="pb-24">
      <StepHeader step={step} onBack={step > 0 && step < 3 ? () => setStep(step - 1) : undefined} />
      <main id="main" className="mx-auto mt-8 w-full max-w-3xl px-4 sm:px-6">
        {step === 0 && <GoalStep onNext={() => setStep(1)} />}
        {step === 1 && <PrefStep onNext={() => setStep(2)} />}
        {step === 2 && (
          <DiagnosticStep
            onDone={(a) => {
              setAnswers(a)
              setStep(3)
            }}
          />
        )}
        {step === 3 && answers && <PathStep answers={answers} />}
      </main>
    </div>
  )
}
