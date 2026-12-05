import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Tabs } from 'radix-ui'
import {
  ArrowRight,
  Coffee,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Pause,
  Play,
  Square,
  Volume2,
  X,
  Sparkles,
  Mic,
  Check,
  Wind,
  Target,
} from 'lucide-react'
import { A11yPanel } from '../components/A11yPanel'
import { Button, Code, Pill, Bar } from '../components/ui'
import { Choices, Confidence } from '../components/Question'
import { Tutor } from '../components/Tutor'
import { WhyThis } from '../components/WhyThis'
import { SpeechNotice } from '../components/SpeechNotice'
import { LOOP_EXPLANATIONS, LOOP_PRACTICE, LOOP_WARMUP, type PracticeItem } from '../mock/data'
import { usePrefs } from '../store/prefs'
import { useProgress } from '../store/progress'
import { useTTS, useSTT } from '../hooks/useSpeech'
import { useT } from '../lib/i18n'
import { cn } from '../lib/cn'

type Stage =
  | { kind: 'intro' }
  | { kind: 'warmup' }
  | { kind: 'explain'; forced?: 'example' }
  | { kind: 'practice'; item: PracticeItem; retry?: boolean }
  | { kind: 'explainBack' }
  | { kind: 'reflect' }
  | { kind: 'done' }

type Rep = 'concise' | 'example' | 'visual' | 'listen'

/* ------------------------------ Timer ------------------------------ */
function useCountdown(minutes: number) {
  const [left, setLeft] = useState(minutes * 60)
  const [running, setRunning] = useState(true)
  useEffect(() => setLeft(minutes * 60), [minutes])
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000)
    return () => clearInterval(id)
  }, [running])
  return { left, running, setRunning }
}
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/* ------------------------------ Explanation ------------------------------ */
function Explanation({ initial, highlightExample }: { initial: Rep; highlightExample?: boolean }) {
  const [rep, setRep] = useState<Rep>(initial)
  const readAloud = usePrefs((s) => s.readAloud)
  const tts = useTTS()
  const e = LOOP_EXPLANATIONS
  const listenChunks = useMemo(
    () => [...e.concise.paras, ...e.example.steps.map((s) => `${s.label}. ${s.text}`)],
    [e],
  )
  const stopTts = tts.stop
  useEffect(() => {
    stopTts()
  }, [rep, stopTts])

  const ListenBtn = ({ chunks }: { chunks: string[] }) =>
    tts.supported ? (
      <Button variant="soft" size="sm" onClick={() => (tts.speaking ? tts.stop() : tts.speak(chunks))} aria-pressed={tts.speaking}>
        {tts.speaking ? <Square size={16} aria-hidden /> : <Volume2 size={16} aria-hidden />} {tts.speaking ? 'Stop' : 'Read aloud'}
      </Button>
    ) : null

  return (
    <div>
      {highlightExample && (
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-teal/40 bg-teal-soft p-4 text-teal" role="status">
          <Sparkles size={20} className="mt-0.5 shrink-0" aria-hidden />
          <p className="font-semibold">Switched to a worked example and shortened this block, as you agreed. You can switch format any time.</p>
        </div>
      )}
      <Tabs.Root value={rep} onValueChange={(v) => setRep(v as Rep)}>
        <Tabs.List aria-label="Choose how to see this explanation" className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-surface-2 p-1.5 sm:grid-cols-4">
          {(
            [
              ['concise', 'In short'],
              ['example', 'Worked example'],
              ['visual', 'Step by step'],
              ['listen', 'Listen'],
            ] as [Rep, string][]
          ).map(([v, l]) => (
            <Tabs.Trigger
              key={v}
              value={v}
              className="min-h-11 rounded-xl px-2 font-semibold text-muted data-[state=active]:bg-surface data-[state=active]:text-ink data-[state=active]:shadow-card"
            >
              {l}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="concise" className="space-y-4 text-xl leading-relaxed">
          {readAloud && <ListenBtn chunks={e.concise.paras} />}
          {e.concise.paras.map((p, i) => (
            <p key={i} className={cn(tts.activeIndex === i && 'tts-active')}>{p}</p>
          ))}
          <Code>{'for amount in orders:\n    print(amount)'}</Code>
        </Tabs.Content>

        <Tabs.Content value="example">
          {readAloud && <div className="mb-4"><ListenBtn chunks={e.example.steps.map((s) => `${s.label}. ${s.text}`)} /></div>}
          <ol className="space-y-4">
            {e.example.steps.map((s, i) => (
              <li key={s.label} className={cn('rounded-2xl border border-line bg-surface p-4', tts.activeIndex === i && 'ring-2 ring-amber')}>
                <p className="text-sm font-bold uppercase tracking-wide text-primary">{s.label}</p>
                <p className="mt-1 text-lg">{s.text}</p>
                {s.code && <Code className="mt-3">{s.code}</Code>}
              </li>
            ))}
          </ol>
        </Tabs.Content>

        <Tabs.Content value="visual">
          <p className="mb-4 text-lg">Watch <code className="rounded bg-surface-2 px-1.5 font-mono">total</code> grow on each pass of the loop:</p>
          <Code>{'total = 0\nfor amount in [1200, 450, 800]:\n    total = total + amount'}</Code>
          <table className="mt-5 w-full overflow-hidden rounded-2xl border border-line text-left text-lg">
            <caption className="sr-only">Value of total after each pass</caption>
            <thead className="bg-surface-2">
              <tr>
                <th scope="col" className="p-3">Pass</th>
                <th scope="col" className="p-3">amount</th>
                <th scope="col" className="p-3">total after</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-line"><td className="p-3">start</td><td className="p-3 text-muted">—</td><td className="p-3 font-mono font-bold">0</td></tr>
              {e.visual.trace.map((r, i) => (
                <motion.tr key={r.pass} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.5 }} className="border-t border-line">
                  <td className="p-3">{r.pass}</td>
                  <td className="p-3 font-mono">{r.amount}</td>
                  <td className="p-3 font-mono font-bold text-teal">{r.total}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </Tabs.Content>

        <Tabs.Content value="listen">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex flex-wrap items-center gap-3">
              {tts.supported ? (
                <Button onClick={() => (tts.speaking ? tts.stop() : tts.speak(listenChunks))} aria-pressed={tts.speaking}>
                  {tts.speaking ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />} {tts.speaking ? 'Pause' : 'Play explanation'}
                </Button>
              ) : (
                <p className="text-muted">Audio isn't available in this browser. The transcript below has everything.</p>
              )}
              <span className="text-sm text-muted">~1 min · speed in Display & support</span>
            </div>
            <p className="mt-5 text-sm font-bold uppercase tracking-wide text-muted">Synchronised transcript</p>
            <div className="mt-2 space-y-3 text-lg">
              {listenChunks.map((c, i) => (
                <p key={i} className={cn('rounded px-1 transition-colors', tts.activeIndex === i && 'tts-active')}>{c}</p>
              ))}
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  )
}

/* ------------------------------ Question stage ------------------------------ */
function QuestionStage({
  item,
  label,
  retry,
  onResult,
  onHint,
  onNext,
}: {
  item: PracticeItem
  label: string
  retry?: boolean
  onResult: (correct: boolean, confidence: number) => void
  onHint: () => void
  onNext: () => void
}) {
  const t = useT()
  const [choice, setChoice] = useState<number | null>(null)
  const [conf, setConf] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const correct = choice === item.answer
  const fbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (revealed) fbRef.current?.focus()
  }, [revealed])

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-primary">{label}{retry && ' · try again with a fresh look'}</p>
      <h1 tabIndex={-1} data-page-title className="mt-2 text-2xl font-bold sm:text-3xl">
        {item.prompt}
      </h1>
      {item.code && <Code className="mt-5 text-lg">{item.code}</Code>}
      <div className="mt-6">
        <Choices name={item.prompt} options={item.options} value={choice} onChange={setChoice} answer={item.answer} revealed={revealed} mono />
      </div>
      {!revealed && (
        <div className="mt-6">
          <Confidence value={conf} onChange={setConf} />
        </div>
      )}

      {revealed && (
        <div
          ref={fbRef}
          tabIndex={-1}
          role="status"
          className={cn('mt-6 rounded-2xl border-2 p-5', correct ? 'border-success/50 bg-success-soft' : 'border-amber/50 bg-amber-soft')}
        >
          <p className={cn('flex items-center gap-2 text-lg font-bold', correct ? 'text-success' : 'text-amber')}>
            {correct ? <Check aria-hidden /> : <Lightbulb aria-hidden />}
            {correct ? 'Yes, that\'s it.' : 'Not quite, and that\'s useful to know.'}
          </p>
          <p className="mt-2 text-lg text-ink">{correct ? item.feedbackRight : item.feedbackWrong[0]}</p>
          {!correct && conf >= 4 && (
            <p className="mt-2 text-muted">You felt sure about this one. These surprises are where the most learning happens.</p>
          )}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {!revealed ? (
          <Button variant="ghost" onClick={onHint}>
            <HelpCircle size={18} aria-hidden /> {t('hint')}
          </Button>
        ) : (
          <span />
        )}
        {!revealed ? (
          <Button
            size="lg"
            disabled={choice === null}
            onClick={() => {
              setRevealed(true)
              onResult(choice === item.answer, conf || 3)
            }}
          >
            {t('check')}
          </Button>
        ) : (
          <Button size="lg" onClick={onNext}>
            {t('continue')} <ArrowRight size={20} aria-hidden />
          </Button>
        )}
      </div>
    </div>
  )
}

/* ------------------------------ Explain back (self-explanation) ------------------------------ */
function ExplainBack({ onNext }: { onNext: (text: string) => void }) {
  const [text, setText] = useState('')
  const speechPref = usePrefs((s) => s.speechInput)
  const stt = useSTT(setText)
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-primary">Explain it in your words</p>
      <h1 tabIndex={-1} data-page-title className="mt-2 text-2xl font-bold sm:text-3xl">
        Why does <code className="rounded bg-surface-2 px-1.5 font-mono">total = 0</code> go <em>before</em> the loop, not inside it?
      </h1>
      <p className="mt-3 text-lg text-muted">One or two sentences. Typing or speaking both count. Explaining is one of the strongest ways to learn.</p>
      <label htmlFor="eb" className="sr-only">Your explanation</label>
      <textarea
        id="eb"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        className="mt-6 w-full rounded-2xl border-2 border-line bg-surface p-4 text-lg"
        placeholder="Because…"
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {stt.supported && (
          <Button variant={stt.listening ? 'danger' : speechPref ? 'soft' : 'secondary'} onClick={() => (stt.listening ? stt.stop() : stt.start())} aria-pressed={stt.listening}>
            <Mic size={18} aria-hidden /> {stt.listening ? 'Stop recording' : 'Speak instead'}
          </Button>
        )}
        <span className="text-sm text-muted">You can edit the transcript before continuing.</span>
      </div>
      <SpeechNotice stt={stt} />
      <div className="mt-8 flex flex-wrap justify-between gap-3">
        <Button variant="ghost" onClick={() => onNext('')}>Skip for now</Button>
        <Button size="lg" onClick={() => onNext(text)} disabled={!text.trim()}>
          Submit explanation <ArrowRight size={20} aria-hidden />
        </Button>
      </div>
    </div>
  )
}

/* ------------------------------ Reflection ------------------------------ */
function Reflect({ onNext }: { onNext: (t: string) => void }) {
  const [hard, setHard] = useState<string | null>(null)
  const [next, setNext] = useState('')
  const chips = ['Where total goes', 'range() end number', 'Reading the code', 'Staying focused', 'Nothing, it clicked']
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-primary">Quick reflection · 30 seconds</p>
      <h1 tabIndex={-1} data-page-title className="mt-2 text-2xl font-bold sm:text-3xl">What was hardest today?</h1>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="What was hardest">
        {chips.map((c) => (
          <button
            key={c}
            onClick={() => setHard(c)}
            aria-pressed={hard === c}
            className={cn('min-h-12 rounded-full border-2 px-4 font-semibold', hard === c ? 'border-primary bg-primary-soft text-primary' : 'border-line bg-surface')}
          >
            {c}
          </button>
        ))}
      </div>
      <label htmlFor="nx" className="mt-8 block text-xl font-bold">What will you try next time? <span className="font-normal text-muted">(optional)</span></label>
      <input id="nx" value={next} onChange={(e) => setNext(e.target.value)} className="mt-3 min-h-12 w-full rounded-2xl border-2 border-line bg-surface px-4 text-lg" placeholder="e.g. trace the variable on paper first" />
      <p className="mt-3 text-sm text-muted">Reflections are private. They are never shown to mentors unless you choose to share.</p>
      <div className="mt-8 flex justify-end">
        <Button size="lg" onClick={() => onNext([hard, next].filter(Boolean).join(' · '))}>
          Finish block <ArrowRight size={20} aria-hidden />
        </Button>
      </div>
    </div>
  )
}

/* ------------------------------ Done + break ------------------------------ */
function Done({ before, after, minutes, adapted }: { before: number; after: number; minutes: number; adapted: boolean }) {
  const nav = useNavigate()
  const [breathing, setBreathing] = useState(false)
  const [m, setM] = useState(before)
  useEffect(() => {
    const id = setTimeout(() => setM(after), 400)
    return () => clearTimeout(id)
  }, [after])
  return (
    <div className="text-center">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }} className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-soft text-4xl" aria-hidden>
        🎉
      </motion.div>
      <h1 tabIndex={-1} data-page-title className="text-3xl font-bold sm:text-4xl">Block complete. Well done.</h1>
      <p className="mt-3 text-lg text-muted">{minutes} focused minute{minutes === 1 ? '' : 's'} on Loops.</p>

      <div className="mx-auto mt-8 max-w-md rounded-3xl border border-line bg-surface p-6 text-left">
        <div className="flex justify-between font-semibold">
          <span>Loops · mastery estimate</span>
          <span className="text-teal">{Math.round(before * 100)}% → {Math.round(after * 100)}%</span>
        </div>
        <div className="mt-2">
          <Bar value={m} label={`Loops mastery now ${Math.round(after * 100)}%`} tone="teal" />
        </div>
        <ul className="mt-4 space-y-2 text-muted">
          <li className="flex gap-2"><Check size={18} className="mt-1 shrink-0 text-teal" aria-hidden /> Accumulator pattern: shown on a new item</li>
          <li className="flex gap-2"><Check size={18} className="mt-1 shrink-0 text-teal" aria-hidden /> Your explanation was saved as evidence</li>
          {adapted && <li className="flex gap-2"><Sparkles size={18} className="mt-1 shrink-0 text-primary" aria-hidden /> The worked-example switch helped: we'll offer it first on similar topics</li>}
        </ul>
        <div className="mt-4">
          <WhyThis
            reason="Next: one independent Build task, so you can show the skill without hints before Loops is marked as demonstrated."
            evidence={['2 of 3 practice items correct after the worked example', 'Hint level 2 used once', 'Delayed review scheduled for tomorrow']}
          />
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-md rounded-3xl bg-surface-2 p-6">
        <p className="flex items-center justify-center gap-2 text-lg font-bold"><Coffee size={20} aria-hidden /> Time for a short break?</p>
        <p className="mt-1 text-muted">Stand up, drink some water, look at something far away.</p>
        {breathing ? (
          <div className="mt-5 flex flex-col items-center" aria-live="polite">
            <motion.div
              className="h-24 w-24 rounded-full bg-teal/30"
              animate={{ scale: [1, 1.5, 1.5, 1] }}
              transition={{ duration: 12, times: [0, 0.33, 0.5, 1], repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden
            />
            <p className="mt-4 font-semibold">Breathe in 4 · hold 2 · out 6</p>
          </div>
        ) : (
          <Button variant="secondary" className="mt-4" onClick={() => setBreathing(true)}>
            <Wind size={18} aria-hidden /> 1-minute breathing break
          </Button>
        )}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={() => nav('/build')}>
          Next: Build task <ArrowRight size={20} aria-hidden />
        </Button>
        <Button size="lg" variant="secondary" onClick={() => nav('/home')}>
          Back to home
        </Button>
      </div>
    </div>
  )
}

/* ------------------------------ Session ------------------------------ */
export function Session() {
  const t = useT()
  const nav = useNavigate()
  const [params] = useSearchParams()
  const struggleDemo = params.get('demo') === 'struggle'
  const listenMode = params.get('mode') === 'listen'
  const prefs = usePrefs()
  const { comps, updateComp, logAdaptation, resolveAdaptation, addBlock, addReflection } = useProgress()
  const before = useRef(comps.loops?.mastery ?? 0.42).current

  const [blockMin, setBlockMin] = useState(prefs.blockMinutes)
  const timer = useCountdown(blockMin)
  const [timerHidden, setTimerHidden] = useState(!prefs.showTimer)

  const initialQueue: Stage[] = useMemo(
    () => [
      { kind: 'intro' },
      { kind: 'warmup' },
      { kind: 'explain' },
      ...LOOP_PRACTICE.map((item) => ({ kind: 'practice' as const, item })),
      { kind: 'explainBack' },
      { kind: 'reflect' },
      { kind: 'done' },
    ],
    [],
  )
  const [queue, setQueue] = useState<Stage[]>(initialQueue)
  const [idx, setIdx] = useState(0)
  const stage = queue[idx]

  const [wrong, setWrong] = useState(0)
  const [missed, setMissed] = useState<PracticeItem | null>(null)
  const [adaptation, setAdaptation] = useState<{ id: string } | null>(null)
  const [adapted, setAdapted] = useState(false)
  const adaptationOffered = useRef(false)
  const pendingAdapt = useRef<string | null>(null)
  const [tutorOpen, setTutorOpen] = useState(false)
  const [nudge, setNudge] = useState(false)
  const nudgesShown = useRef(0)
  const [, setHintLevel] = useState(0)

  const go = useCallback(() => setIdx((i) => Math.min(i + 1, queue.length - 1)), [queue.length])
  // After a missed item, the suggestion appears when the learner presses Continue (never covers feedback)
  const next = useCallback(() => {
    if (pendingAdapt.current) {
      setAdaptation({ id: pendingAdapt.current })
      pendingAdapt.current = null
      return
    }
    go()
  }, [go])

  // Focus heading on every stage change
  useEffect(() => {
    requestAnimationFrame(() => document.querySelector<HTMLElement>('[data-page-title]')?.focus())
  }, [idx])

  // Esc leaves the session (the only way out is always one key away)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !tutorOpen && !document.querySelector('[role="dialog"]')) nav('/home')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [nav, tutorOpen])

  // Gentle drift nudge (FR-18): after idle time, capped by learner preference
  useEffect(() => {
    if (prefs.nudges === 'off' || stage.kind !== 'practice') return
    const cap = prefs.nudges === 'gentle' ? 1 : 3
    if (nudgesShown.current >= cap) return
    let id = setTimeout(fire, struggleDemo ? 25000 : 60000)
    function fire() {
      nudgesShown.current += 1
      setNudge(true)
    }
    const reset = () => {
      clearTimeout(id)
      id = setTimeout(fire, struggleDemo ? 25000 : 60000)
    }
    window.addEventListener('pointerdown', reset)
    window.addEventListener('keydown', reset)
    return () => {
      clearTimeout(id)
      window.removeEventListener('pointerdown', reset)
      window.removeEventListener('keydown', reset)
    }
  }, [stage, prefs.nudges, struggleDemo])

  const onResult = (item: PracticeItem, correct: boolean, confidence: number) => {
    const m = comps.loops.mastery
    updateComp('loops', { mastery: Math.max(0.05, Math.min(0.95, m + (correct ? 0.07 : -0.03))), confidence: confidence / 5, state: 'attempted' })
    if (!correct) {
      const w = wrong + 1
      setWrong(w)
      if (stage.kind === 'practice') setMissed(item)
      const threshold = struggleDemo ? 1 : 2
      if (w >= threshold && !adaptationOffered.current && stage.kind === 'practice') {
        adaptationOffered.current = true
        const id = logAdaptation({
          title: 'Shorter block + worked example on Loops',
          reason: `${w} loop answers missed in this block`,
          evidence: [`${w} of the last ${Math.min(3, w + 1)} loop items incorrect`, 'Worked examples helped you on if/else last week', `Block ${blockMin} min → 10 min`],
          accepted: null,
        })
        pendingAdapt.current = id
      }
    }
  }

  const acceptAdaptation = () => {
    if (!adaptation) return
    resolveAdaptation(adaptation.id, true)
    setAdapted(true)
    setBlockMin(10)
    // Insert a worked example + a retry of the missed item, drop the last new item (shorter block)
    setQueue((q) => {
      const rest = q.slice(idx + 1).filter((s) => !(s.kind === 'practice' && s.item.id === 'p3'))
      const insert: Stage[] = [{ kind: 'explain', forced: 'example' }]
      if (missed) insert.push({ kind: 'practice', item: missed, retry: true })
      return [...q.slice(0, idx + 1), ...insert, ...rest]
    })
    setAdaptation(null)
    go()
  }
  const declineAdaptation = () => {
    if (adaptation) resolveAdaptation(adaptation.id, false)
    setAdaptation(null)
    go()
  }

  const progressStages: Stage[] = queue.filter((s) => s.kind !== 'intro' && s.kind !== 'done')
  const pos = Math.max(0, progressStages.indexOf(stage))
  const practiceNum = queue.slice(0, idx + 1).filter((s) => s.kind === 'practice').length
  const practiceTotal = queue.filter((s) => s.kind === 'practice').length

  const tutorLadder = stage.kind === 'practice' ? stage.item.ladder : stage.kind === 'warmup' ? LOOP_WARMUP.ladder : LOOP_PRACTICE[1].ladder

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Minimal top bar: exit, progress, timer, display */}
      <header className="sticky top-0 z-30 border-b border-line bg-focusbg/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-3 px-4">
          <Button variant="ghost" size="sm" onClick={() => nav('/home')} aria-label={`${t('exit')} (Esc). Progress is saved.`} className="w-11 px-0">
            <X aria-hidden />
          </Button>
          <div className="flex flex-1 items-center gap-1" role="progressbar" aria-label="Block progress" aria-valuemin={0} aria-valuemax={progressStages.length} aria-valuenow={stage.kind === 'done' ? progressStages.length : pos}>
            {progressStages.map((_, i) => (
              <span key={i} className={cn('h-2 flex-1 rounded-full transition-colors', stage.kind === 'done' || i < pos ? 'bg-teal' : i === pos ? 'bg-primary' : 'bg-line')} />
            ))}
          </div>
          {!timerHidden ? (
            <div className="flex items-center gap-1">
              <span className={cn('min-w-14 text-right font-mono font-bold tabular-nums', timer.left === 0 && 'text-amber')} aria-label={`Time left ${fmt(timer.left)}`} role="timer">
                {fmt(timer.left)}
              </span>
              <Button variant="ghost" size="sm" className="w-10 px-0" onClick={() => timer.setRunning(!timer.running)} aria-label={timer.running ? 'Pause timer' : 'Resume timer'}>
                {timer.running ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
              </Button>
              <Button variant="ghost" size="sm" className="w-10 px-0" onClick={() => setTimerHidden(true)} aria-label="Hide timer">
                <EyeOff size={16} aria-hidden />
              </Button>
            </div>
          ) : (
            <Button variant="ghost" size="sm" className="w-10 px-0" onClick={() => setTimerHidden(false)} aria-label="Show timer">
              <Eye size={16} aria-hidden />
            </Button>
          )}
          <A11yPanel compactTrigger />
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 pb-24 pt-8 sm:pt-12">
        <AnimatePresence mode="wait">
          <motion.div key={idx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
            {stage.kind === 'intro' && (
              <div>
                <Pill tone="primary"><Target size={14} aria-hidden /> Focus block · {blockMin} min</Pill>
                <h1 tabIndex={-1} data-page-title className="mt-4 text-3xl font-bold sm:text-4xl">Loops: repeat work automatically</h1>
                <p className="mt-4 text-xl text-muted">
                  By the end you'll be able to <strong className="text-ink">use a for loop to add up a list of numbers</strong>, the pattern behind most spreadsheet automation.
                </p>
                <ol className="mt-8 grid gap-3 sm:grid-cols-2">
                  {['1 warm-up question', 'A short explanation, your format', `${practiceTotal} practice questions`, 'Explain it back + reflect'].map((s, i) => (
                    <li key={s} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 font-semibold">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-primary">{i + 1}</span> {s}
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-muted">Notifications are paused. Press <kbd className="rounded border border-line px-1.5 font-mono">Esc</kbd> to leave any time; your progress is saved.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button size="lg" onClick={go}>
                    Begin <ArrowRight size={20} aria-hidden />
                  </Button>
                  <Button size="lg" variant="secondary" onClick={() => setBlockMin(10)}>
                    Make it shorter (10 min)
                  </Button>
                </div>
              </div>
            )}

            {stage.kind === 'warmup' && (
              <QuestionStage item={LOOP_WARMUP} label="Warm-up · from last time" onResult={(c, conf) => onResult(LOOP_WARMUP, c, conf)} onHint={() => setTutorOpen(true)} onNext={go} />
            )}

            {stage.kind === 'explain' && (
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-primary">Learn</p>
                <h1 tabIndex={-1} data-page-title className="mb-6 mt-2 text-3xl font-bold">How a for loop works</h1>
                <Explanation initial={stage.forced ?? (listenMode ? 'listen' : prefs.examplesFirst ? 'example' : 'concise')} highlightExample={!!stage.forced} />
                <div className="mt-8 flex justify-end">
                  <Button size="lg" onClick={go}>
                    I'm ready to practise <ArrowRight size={20} aria-hidden />
                  </Button>
                </div>
              </div>
            )}

            {stage.kind === 'practice' && (
              <QuestionStage
                key={stage.item.id + (stage.retry ? '-r' : '')}
                item={stage.item}
                retry={stage.retry}
                label={`Practice ${practiceNum} of ${practiceTotal}`}
                onResult={(c, conf) => onResult(stage.item, c, conf)}
                onHint={() => setTutorOpen(true)}
                onNext={next}
              />
            )}

            {stage.kind === 'explainBack' && (
              <ExplainBack
                onNext={(text) => {
                  if (text) addReflection(`Explanation: ${text}`)
                  go()
                }}
              />
            )}

            {stage.kind === 'reflect' && (
              <Reflect
                onNext={(text) => {
                  if (text) addReflection(text)
                  addBlock(blockMin)
                  updateComp('loops', { mastery: Math.max(comps.loops.mastery, 0.64), state: 'attempted' })
                  go()
                }}
              />
            )}

            {stage.kind === 'done' && <Done before={before} after={Math.max(comps.loops.mastery, 0.64)} minutes={Math.max(1, Math.ceil((blockMin * 60 - timer.left) / 60))} adapted={adapted} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Adaptation offer (FR-4, FR-12): reason, evidence, accept or keep going */}
      <AnimatePresence>
        {adaptation && (
          <motion.div
            role="alertdialog"
            aria-labelledby="ad-h"
            aria-describedby="ad-d"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed inset-x-0 bottom-0 z-40 p-4"
          >
            <div className="mx-auto max-w-2xl rounded-3xl border-2 border-primary/40 bg-surface p-6 shadow-2xl">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary">
                <Sparkles size={16} aria-hidden /> Suggestion
              </p>
              <h2 id="ad-h" className="mt-2 text-2xl font-bold" tabIndex={-1} ref={(el) => el?.focus()}>
                Loops look tricky right now. Try a shorter block with a worked example?
              </h2>
              <p id="ad-d" className="mt-2 text-lg text-muted">
                We'll show a step-by-step example, retry the one you missed, and finish in about 10 minutes instead of {blockMin}.
              </p>
              <div className="mt-4">
                <WhyThis
                  reason="You missed two loop questions in a row. On if/else last week, a worked example before practice helped you get the next items right."
                  evidence={['Practice: 2 recent loop items incorrect', 'Same misconception tag: loop body / accumulator', 'if/else, Nov 28: accuracy rose from 50% to 100% after a worked example']}
                  benefit="Less load now, and a better chance the idea sticks. This is a suggestion; it's your call."
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button size="lg" onClick={acceptAdaptation}>
                  Yes, switch it up
                </Button>
                <Button size="lg" variant="secondary" onClick={declineAdaptation}>
                  No thanks, keep going
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gentle nudge: a choice, never a scolding */}
      <AnimatePresence>
        {nudge && !adaptation && (
          <motion.div role="status" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} className="fixed inset-x-0 bottom-0 z-40 p-4">
            <div className="mx-auto max-w-xl rounded-3xl border border-line bg-surface p-5 shadow-2xl">
              <p className="text-lg font-bold">Still with it? No pressure.</p>
              <p className="mt-1 text-muted">Pick whatever helps right now:</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={() => { setNudge(false); timer.setRunning(false) }}>
                  <Coffee size={16} aria-hidden /> Take a 5-min break
                </Button>
                <Button variant="secondary" size="sm" onClick={() => { setNudge(false); setTutorOpen(true) }}>
                  <HelpCircle size={16} aria-hidden /> Get a hint
                </Button>
                <Button variant="secondary" size="sm" onClick={() => { setNudge(false); nav('/session?mode=listen') }}>
                  <Volume2 size={16} aria-hidden /> Switch to listening
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setNudge(false)}>
                  I'm fine, dismiss
                </Button>
              </div>
              <p className="mt-3 text-xs text-muted">You can turn these check-ins off in Display & support.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tutor trigger (only during learning stages) */}
      {['warmup', 'explain', 'practice'].includes(stage.kind) && !tutorOpen && !adaptation && (
        <div className="fixed bottom-4 right-4 z-30">
          <Button variant="soft" onClick={() => setTutorOpen(true)} className="shadow-card">
            <HelpCircle size={18} aria-hidden /> Ask the tutor
          </Button>
        </div>
      )}
      <Tutor open={tutorOpen} onOpenChange={setTutorOpen} ladder={tutorLadder} topic="Loops" onLevel={setHintLevel} />
    </div>
  )
}
