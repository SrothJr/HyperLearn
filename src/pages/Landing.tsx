import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  Brain,
  Ear,
  Focus,
  Hammer,
  HelpCircle,
  Languages,
  Mic,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wifi,
  BadgeCheck,
  Eye,
  Ban,
  Check,
} from 'lucide-react'
import { A11yPanel } from '../components/A11yPanel'
import { ButtonLink, Logo, Pill } from '../components/ui'
import { SkipLink, useRouteFocus } from '../components/AppShell'
import { DemoDirector } from '../components/DemoDirector'
import { useT } from '../lib/i18n'
import { usePrefs } from '../store/prefs'
import { useProgress } from '../store/progress'

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  const appMotion = usePrefs((s) => s.reducedMotion)
  if (reduce || appMotion) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Hero product preview: the "next step + why" card ---------- */
function HeroPreview() {
  const [showWhy, setShowWhy] = useState(false)
  useEffect(() => {
    const id = setInterval(() => setShowWhy((s) => !s), 3200)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="relative" aria-hidden>
      <div className="decor absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 via-teal/10 to-transparent blur-2xl" />
      <div className="rounded-3xl border border-line bg-surface p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <Pill tone="primary">
            <Sparkles size={14} /> Your next step
          </Pill>
          <span className="text-sm text-muted">20 min · Focus</span>
        </div>
        <p className="font-display text-2xl font-bold">Loops: repeat work automatically</p>
        <p className="mt-1 text-muted">Unlocks Functions, Files and Automation.</p>
        <div className={`mt-4 overflow-hidden rounded-2xl border border-line bg-surface-2 transition-all duration-500 ${showWhy ? 'max-h-60 p-4 opacity-100' : 'max-h-0 p-0 opacity-0'}`}>
          <p className="mb-2 flex items-center gap-2 font-semibold">
            <HelpCircle size={16} className="text-primary" /> Why this?
          </p>
          <ul className="space-y-1 text-sm text-muted">
            <li>✓ You solved if/else confidently</li>
            <li>✓ Your range() answer was unsure</li>
            <li>✓ Loops unlock 3 skills on your path</li>
          </ul>
        </div>
        <div className="mt-5 flex gap-3">
          <span className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-primary font-semibold text-on-primary">Start focus block</span>
          <span className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-line px-4 font-semibold">Something else</span>
        </div>
      </div>
      <div className="absolute -bottom-6 -left-6 hidden rotate-[-4deg] rounded-2xl border border-line bg-surface px-4 py-3 shadow-xl sm:block">
        <p className="text-sm font-semibold text-teal">✓ Loops · Demonstrated</p>
        <p className="text-xs text-muted">AI assistance labelled</p>
      </div>
      <div className="absolute -right-4 -top-5 hidden rotate-[5deg] rounded-2xl border border-line bg-surface px-4 py-3 shadow-xl sm:block">
        <p className="text-sm font-semibold">📈 In 62% of junior postings</p>
      </div>
    </div>
  )
}

/* ---------- Closed learning loop diagram (PRD §1.1) ---------- */
const LOOP = [
  { label: 'Goal', desc: 'Start from a career outcome, not a catalogue.' },
  { label: 'Activity', desc: 'A short focus block: explain, practise, check.' },
  { label: 'Evidence', desc: 'Accuracy, confidence, hints, reasoning: never labels.' },
  { label: 'Learner model', desc: 'Mastery per skill, updated with every attempt.' },
  { label: 'Next step', desc: 'One recommendation, with the reason and an override.' },
  { label: 'Review', desc: 'Spaced retrieval right before you would forget.' },
  { label: 'Transfer', desc: 'Apply the skill in a new context.' },
  { label: 'Proof', desc: 'Projects and verifiable credentials.' },
]

function LoopDiagram() {
  const [active, setActive] = useState(0)
  const reduce = usePrefs((s) => s.reducedMotion)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % LOOP.length), 1800)
    return () => clearInterval(id)
  }, [reduce])
  const R = 150
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Diagram of the HyperLearn closed learning loop with 8 stages">
          <circle cx="200" cy="200" r={R} fill="none" stroke="var(--line)" strokeWidth="3" strokeDasharray="6 8" />
          {LOOP.map((s, i) => {
            const a = (i / LOOP.length) * Math.PI * 2 - Math.PI / 2
            const x = 200 + R * Math.cos(a)
            const y = 200 + R * Math.sin(a)
            const on = i === active
            return (
              <g key={s.label} onMouseEnter={() => setActive(i)} style={{ cursor: 'pointer' }}>
                <circle cx={x} cy={y} r={on ? 30 : 24} fill={on ? 'var(--primary)' : 'var(--surface)'} stroke={i < 5 ? 'var(--primary)' : 'var(--teal)'} strokeWidth="3" style={{ transition: 'all .3s' }} />
                <text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={on ? 'var(--primary-ink)' : 'var(--ink)'}>
                  {i + 1}
                </text>
              </g>
            )
          })}
          <text x="200" y="190" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--ink)" fontFamily="Lexend">
            {LOOP[active].label}
          </text>
          <text x="200" y="218" textAnchor="middle" fontSize="13" fill="var(--ink-muted)">
            {active < 5 ? 'inner loop · every session' : 'outer loop · builds real skill'}
          </text>
        </svg>
      </div>
      <ol className="grid gap-2 sm:grid-cols-2">
        {LOOP.map((s, i) => (
          <li key={s.label}>
            <button
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`h-full w-full rounded-2xl border-2 p-4 text-left transition-colors ${i === active ? 'border-primary bg-primary-soft' : 'border-line bg-surface hover:border-primary/50'}`}
            >
              <span className="font-bold">
                {i + 1}. {s.label}
              </span>
              <span className="mt-1 block text-sm text-muted">{s.desc}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

const FEATURES = [
  { Icon: Focus, title: 'Focus mode that actually focuses', text: 'One task per screen, no sidebars, no notifications. A timer you can hide. Breaks that are suggested, never forced.' },
  { Icon: Eye, title: 'Every change, explained', text: '"Why this?" sits on every recommendation, with the evidence behind it and a one-tap override.' },
  { Icon: Brain, title: 'An AI coach, not a cheat', text: 'The tutor climbs a six-step help ladder: question, nudge, concept, hint, example, explanation. It never does graded work for you.' },
  { Icon: Mic, title: 'Speak your solution', text: 'Describe code in Bangla-English. The AI builds exactly what you said, bugs included, so you learn by fixing your own thinking.' },
  { Icon: BadgeCheck, title: 'Proof employers can verify', text: 'Open Badges 3.0 credentials backed by projects, transfer tasks and an oral check. AI help is always labelled.' },
  { Icon: Wifi, title: 'Built for all of Bangladesh', text: 'Bangla and English, mobile-first, light on data, installable, and designed to work offline.' },
]

const SUPPORTS = [
  { Icon: Ear, label: 'Read-aloud with highlighted text' },
  { Icon: Mic, label: 'Speak instead of type' },
  { Icon: Languages, label: 'বাংলা & English' },
  { Icon: Focus, label: 'Focus blocks you size' },
  { Icon: Eye, label: 'Hyperlegible & dyslexia-friendly fonts' },
  { Icon: Target, label: 'Tiny first steps for big tasks' },
]

export function Landing() {
  const t = useT()
  const onboarded = useProgress((s) => s.onboarded)
  useRouteFocus()
  const startTo = onboarded ? '/home' : '/start'

  return (
    <div className="min-h-dvh">
      <SkipLink />
      <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="HyperLearn home">
            <Logo />
          </Link>
          <nav aria-label="Sections" className="ml-6 hidden gap-1 md:flex">
            {[
              ['#how', 'How it works'],
              ['#inclusive', 'Accessibility'],
              ['#science', 'The science'],
              ['#impact', 'Impact'],
            ].map(([h, l]) => (
              <a key={h} href={h} className="inline-flex min-h-11 items-center rounded-xl px-3 font-semibold text-muted hover:bg-surface-2 hover:text-ink">
                {l}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <A11yPanel compactTrigger />
            <ButtonLink to={startTo} size="sm" className="hidden sm:inline-flex">
              {onboarded ? 'Continue learning' : t('tryDemo')}
            </ButtonLink>
          </div>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="mesh relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-24">
            <Reveal>
              <Pill tone="teal" className="mb-6">
                <Sparkles size={14} aria-hidden /> SDG 4 · Inclusive, job-ready learning for Bangladesh
              </Pill>
              <h1 tabIndex={-1} data-page-title className="text-4xl font-bold sm:text-6xl">
                {t('heroA')} <span className="text-gradient">{t('heroB')}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{t('heroSub')}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to={startTo} size="lg">
                  {onboarded ? 'Continue learning' : t('tryDemo')} <ArrowRight size={20} aria-hidden />
                </ButtonLink>
                <ButtonLink to="/mentor" variant="secondary" size="lg">
                  <Users size={20} aria-hidden /> {t('mentorDemo')}
                </ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-muted">
                {['All accessibility free', 'No diagnosis, ever', 'Works on low-end phones', 'Bangla & English'].map((x) => (
                  <li key={x} className="flex items-center gap-1.5">
                    <Check size={16} className="text-teal" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15}>
              <HeroPreview />
            </Reveal>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-labelledby="problem">
          <Reveal>
            <p className="font-bold uppercase tracking-wider text-primary">The problem</p>
            <h2 id="problem" className="mt-2 max-w-3xl text-3xl font-bold sm:text-4xl">
              Capable learners drop out because the format doesn't fit, not because they can't learn.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { n: '01', t: 'One pace for everyone', d: 'Fixed-length lessons assume equal attention, prior knowledge and energy. Many learners fall behind on day one.' },
              { n: '02', t: 'Feedback that comes too late', d: 'A score at the end of a module tells you that you failed, not what to do next.' },
              { n: '03', t: 'Certificates prove attendance', d: 'Employers in Bangladesh want proof of what you can do. Completion badges don\'t show that.' },
            ].map((c, i) => (
              <Reveal key={c.n} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-line bg-surface p-7">
                  <p className="font-display text-4xl font-bold text-primary/40">{c.n}</p>
                  <h3 className="mt-3 text-xl font-bold">{c.t}</h3>
                  <p className="mt-2 text-muted">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* LOOP */}
        <section id="how" className="border-y border-line bg-surface py-20" aria-labelledby="how-h">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <p className="font-bold uppercase tracking-wider text-primary">How it works</p>
              <h2 id="how-h" className="mt-2 max-w-3xl text-3xl font-bold sm:text-4xl">
                Not a lesson library. Not a chatbot. A closed learning loop.
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-muted">
                Every attempt produces evidence. Evidence updates a model of what you know. That model picks your next step, and tells you why.
              </p>
            </Reveal>
            <div className="mt-12">
              <LoopDiagram />
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-labelledby="feat">
          <Reveal>
            <h2 id="feat" className="text-3xl font-bold sm:text-4xl">
              Designed around how people actually learn
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <div className="group h-full rounded-3xl border border-line bg-surface p-7 transition-shadow hover:shadow-xl">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-transform group-hover:scale-110">
                    <f.Icon size={24} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
                  <p className="mt-2 text-muted">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* INCLUSIVE */}
        <section id="inclusive" className="py-20" aria-labelledby="inc">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal>
              <p className="font-bold uppercase tracking-wider text-teal">Inclusive by default</p>
              <h2 id="inc" className="mt-2 text-3xl font-bold sm:text-4xl">
                Support without stigma. Every accommodation, free, for everyone.
              </h2>
              <p className="mt-4 text-lg text-muted">
                You never need a diagnosis to get support, and HyperLearn never guesses one. We describe the task, never the person: "a shorter step might help", never "you have a short attention span".
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {SUPPORTS.map((s) => (
                  <li key={s.label} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 font-semibold">
                    <s.Icon size={20} className="shrink-0 text-teal" aria-hidden /> {s.label}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <A11yPanel />
                <span className="text-sm text-muted">Try it now: every setting applies instantly.</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-line bg-surface p-5">
                  <p className="mb-3 text-sm font-bold text-muted">Explore mode</p>
                  <div className="space-y-2" aria-hidden>
                    <div className="h-3 w-2/3 rounded bg-primary/30" />
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-14 rounded-xl bg-primary-soft" />
                      <div className="h-14 rounded-xl bg-teal-soft" />
                      <div className="h-14 rounded-xl bg-amber-soft" />
                    </div>
                    <div className="h-20 rounded-xl bg-surface-2" />
                  </div>
                  <p className="mt-3 text-sm text-muted">Colourful, motivating overview of your path.</p>
                </div>
                <div className="rounded-3xl border-2 border-primary bg-focusbg p-5">
                  <p className="mb-3 text-sm font-bold text-primary">Focus mode</p>
                  <div className="flex h-[124px] flex-col items-center justify-center gap-2" aria-hidden>
                    <div className="h-3 w-3/4 rounded bg-ink/20" />
                    <div className="h-3 w-1/2 rounded bg-ink/20" />
                    <div className="mt-2 h-9 w-28 rounded-xl bg-primary" />
                  </div>
                  <p className="mt-3 text-sm text-muted">One task. Nothing else on screen.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SCIENCE */}
        <section id="science" className="border-y border-line bg-surface py-20" aria-labelledby="sci">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <p className="font-bold uppercase tracking-wider text-primary">The science</p>
              <h2 id="sci" className="mt-2 max-w-3xl text-3xl font-bold sm:text-4xl">
                Built on well-replicated learning research, and honest about its limits.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  ['Retrieval practice', 'Roediger & Karpicke 2006'],
                  ['Spaced review', 'Cepeda et al. 2006'],
                  ['Interleaving', 'Rohrer & Taylor 2007'],
                  ['Worked examples', 'Sweller 1988'],
                  ['Mastery & knowledge tracing', 'Bloom 1984; Corbett & Anderson 1994'],
                  ['Step-level tutoring', 'VanLehn 2011'],
                  ['Self-explanation', 'Chi et al. 1994'],
                  ['Implementation intentions', 'Gollwitzer 1999'],
                ].map(([a, b]) => (
                  <li key={a} className="rounded-2xl border border-line p-4">
                    <p className="font-bold">{a}</p>
                    <p className="text-sm text-muted">{b}</p>
                  </li>
                ))}
              </ul>
              <div className="rounded-3xl bg-surface-2 p-7">
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  <Ban size={22} className="text-danger" aria-hidden /> What we don't claim
                </h3>
                <ul className="mt-4 space-y-3 text-muted">
                  <li><strong className="text-ink">No learning styles.</strong> Matching to a "style" doesn't improve learning (Pashler et al. 2008). We adapt to your evidence, not a label.</li>
                  <li><strong className="text-ink">No diagnosis.</strong> Behaviour is evidence about learning, never about a condition.</li>
                  <li><strong className="text-ink">No webcam or emotion tracking.</strong> Ever.</li>
                  <li><strong className="text-ink">No borrowed effect sizes.</strong> We report only what our own pilots measure.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT */}
        <section id="impact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-labelledby="imp">
          <Reveal>
            <h2 id="imp" className="text-3xl font-bold sm:text-4xl">
              Free for learners. Funded by those who benefit.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { Icon: ShieldCheck, tag: 'SDG 4.5', t: 'Equal access', d: 'Every accessibility feature and the full adaptive loop are free, forever.' },
              { Icon: Hammer, tag: 'SDG 4.4', t: 'Skills for work', d: 'Pathways mapped to BNQF and ESCO, with live demand from job postings.' },
              { Icon: Users, tag: 'Sustainable', t: 'Institutions & employers pay', d: 'Cohort licences, programme funding and employer briefs fund subsidised seats.' },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-line bg-surface p-7">
                  <div className="flex items-center justify-between">
                    <c.Icon size={28} className="text-teal" aria-hidden />
                    <Pill tone="teal">{c.tag}</Pill>
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{c.t}</h3>
                  <p className="mt-2 text-muted">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="decor-cta mt-16 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#3b3fd8] to-[#0b7a70] p-10 text-white sm:p-14">
              <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Find a path that fits how you learn.</h2>
              <p className="mt-3 max-w-xl text-lg text-white/90">Three minutes from career goal to a personal path. No sign-up needed for the demo.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={startTo} className="inline-flex min-h-14 items-center gap-2 rounded-xl bg-white px-7 text-lg font-semibold text-[#2f32b8] hover:bg-white/90">
                  {onboarded ? 'Continue learning' : t('tryDemo')} <ArrowRight size={20} aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Logo className="text-base" />
          <p>Competition prototype · AI and backend responses are simulated in the browser.</p>
          <div className="flex gap-4">
            <Link to="/data" className="underline-offset-4 hover:underline">How we use data</Link>
            <Link to="/verify/hl-loops-7f3a" className="underline-offset-4 hover:underline">Verify a credential</Link>
          </div>
        </div>
      </footer>
      <DemoDirector />
    </div>
  )
}

