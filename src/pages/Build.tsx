import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, HelpCircle, Mic, Play, Square, Wand2, XCircle, AlertTriangle, ShieldCheck, FileAudio } from 'lucide-react'
import { AuthorshipLabel, Button, Card, Loading, PageHeader, Pill } from '../components/ui'
import { Tutor } from '../components/Tutor'
import { SpeechNotice } from '../components/SpeechNotice'
import { BUILD_TASK } from '../mock/data'
import { BUILD_LADDER, delay, interpretDescription, runTests, type TestResult } from '../mock/api'
import { useSTT } from '../hooks/useSpeech'
import { usePrefs } from '../store/prefs'
import { useProgress, type Authorship } from '../store/progress'
import { cn } from '../lib/cn'

const STEPS = ['Describe', 'Confirm plan', 'Code & tests', 'Explain', 'Evidence']

export function Build() {
  const nav = useNavigate()
  const theme = usePrefs((s) => s.theme)
  const { updateComp, logAdaptation } = useProgress()
  const [step, setStep] = useState(0)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState<string | null>(null)
  const [interp, setInterp] = useState<Awaited<ReturnType<typeof interpretDescription>> | null>(null)
  const [code, setCode] = useState('')
  const [authorship, setAuthorship] = useState<Authorship>('ai-generated')
  const [tests, setTests] = useState<TestResult[] | null>(null)
  const [runs, setRuns] = useState(0)
  const [revisions, setRevisions] = useState(0)
  const [tutorOpen, setTutorOpen] = useState(false)
  const [hintLevel, setHintLevel] = useState(0)
  const [oral, setOral] = useState('')
  const [oralResult, setOralResult] = useState<'ok' | 'partial' | null>(null)
  const [lang, setLang] = useState<'bn-BD' | 'en-IN'>('en-IN')

  const onSpeech = useCallback((t: string) => setText(t), [])
  const stt = useSTT(onSpeech)
  const oralStt = useSTT(useCallback((t: string) => setOral(t), []))

  const simulateVoice = async () => {
    setText('')
    setBusy('listening')
    const words = BUILD_TASK.sampleTranscript.split(' ')
    let acc = ''
    for (const w of words) {
      acc += (acc ? ' ' : '') + w
      setText(acc)
      await delay(110)
    }
    setBusy(null)
  }

  const interpret = async () => {
    stt.stop()
    setBusy('Understanding your description…')
    const r = await interpretDescription(text)
    setInterp(r)
    setBusy(null)
    setStep(1)
  }

  const generate = async () => {
    if (!interp) return
    setBusy('Writing code that does exactly what you described…')
    await delay(1100)
    setCode(interp.code)
    setAuthorship('ai-generated')
    setTests(null)
    setBusy(null)
    setStep(2)
  }

  const run = async () => {
    setBusy('Running 4 tests in the sandbox…')
    setTests(null)
    const r = await runTests(code)
    setTests(r)
    setRuns((n) => n + 1)
    setBusy(null)
  }

  const allPass = tests?.every((t) => t.pass)

  const checkOral = async () => {
    oralStt.stop()
    setBusy('Checking your explanation against the key idea…')
    await delay(1300)
    const t = oral.toLowerCase()
    setOralResult(/(once|reset|every|each|zero|before|wipe|overwrit|start|age|proti)/.test(t) ? 'ok' : 'partial')
    setBusy(null)
  }

  const finish = () => {
    updateComp('loops', { state: 'demonstrated', mastery: 0.81, aiAssisted: true })
    updateComp('functions', { state: 'ready' })
    logAdaptation({
      title: 'Loops moved to "Demonstrated" (AI assistance labelled)',
      reason: 'Build task passed all tests after you revised your own description, and the oral check confirmed understanding.',
      evidence: [`${revisions} description revision(s)`, `${runs} test run(s)`, `Hint level ${hintLevel} used`, 'Oral check passed'],
      accepted: true,
    })
    setStep(4)
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader eyebrow="Build mode · Loops" title={BUILD_TASK.title}>
        {BUILD_TASK.brief}
      </PageHeader>

      <nav aria-label="Build steps" className="mb-8">
        <ol className="flex flex-wrap gap-2">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? 'step' : undefined} className={cn('inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold', i === step ? 'bg-primary text-on-primary' : i < step ? 'bg-teal-soft text-teal' : 'bg-surface-2 text-muted')}>
              {i < step ? <Check size={16} aria-hidden /> : <span aria-hidden>{i + 1}</span>} {s}
            </li>
          ))}
        </ol>
      </nav>

      {busy && busy !== 'listening' && (
        <Card className="mb-6">
          <Loading label={busy} />
        </Card>
      )}

      {/* STEP 0: describe */}
      {step === 0 && (
        <Card>
          <h2 className="text-2xl font-bold">Describe your solution in your own words</h2>
          <p className="mt-2 text-muted">Speak or type, in Bangla, English or a mix. Don't write code. Explain the steps like you would to a friend.</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {stt.supported ? (
              <>
                <Button variant={stt.listening ? 'danger' : 'primary'} onClick={() => (stt.listening ? stt.stop() : stt.start(lang))} aria-pressed={stt.listening}>
                  {stt.listening ? <Square size={18} aria-hidden /> : <Mic size={18} aria-hidden />} {stt.listening ? 'Stop recording' : 'Speak'}
                </Button>
                <label className="sr-only" htmlFor="sttlang">Speech language</label>
                <select id="sttlang" value={lang} onChange={(e) => setLang(e.target.value as typeof lang)} className="min-h-12 rounded-xl border-2 border-line bg-surface px-3 font-semibold">
                  <option value="en-IN">English / Banglish</option>
                  <option value="bn-BD">বাংলা</option>
                </select>
              </>
            ) : (
              null
            )}
            <Button variant="secondary" onClick={simulateVoice} disabled={busy === 'listening'}>
              <FileAudio size={18} aria-hidden /> Use a sample voice clip
            </Button>
          </div>
          <SpeechNotice stt={stt} showUnsupported />
          {(stt.listening || busy === 'listening') && (
            <p className="mt-4 flex items-center gap-2 font-semibold text-danger" role="status">
              <span className="h-3 w-3 animate-pulse rounded-full bg-danger" aria-hidden /> Listening… transcript appears live below
            </p>
          )}
          <label htmlFor="desc" className="mt-5 block font-semibold">
            Transcript <span className="font-normal text-muted">(edit anything before continuing)</span>
          </label>
          <textarea
            id="desc"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            className="mt-2 w-full rounded-2xl border-2 border-line bg-surface p-4 text-lg"
            placeholder="For each order amount…"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <AuthorshipLabel kind="learner" />
            <p className="text-sm text-muted">Raw audio is deleted right after transcription.</p>
          </div>
          <div className="mt-6 flex justify-end">
            <Button size="lg" disabled={text.trim().length < 15 || !!busy} onClick={interpret}>
              Interpret my description <ArrowRight size={20} aria-hidden />
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 1: confirm interpretation */}
      {step === 1 && interp && !busy && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-xl font-bold">What I understood</h2>
            <ol className="mt-4 space-y-2">
              {interp.requirement.map((r, i) => (
                <li key={i} className={cn('flex gap-3 rounded-xl p-2 text-lg', /Inside the loop/.test(r) && 'bg-surface-2')}>
                  <span className="font-bold text-primary">{i + 1}.</span> {r}
                </li>
              ))}
            </ol>
            <blockquote className="mt-4 border-l-4 border-line pl-4 text-muted">“{text}”</blockquote>
          </Card>
          <Card>
            <h2 className="text-xl font-bold">Plan (pseudocode)</h2>
            <pre className="mt-4 rounded-xl bg-surface-2 p-4 font-mono text-lg leading-relaxed">{interp.plan.join('\n')}</pre>
            <p className="mt-4 flex gap-2 rounded-xl bg-amber-soft p-3 text-amber">
              <AlertTriangle size={20} className="mt-0.5 shrink-0" aria-hidden />
              <span>I build <strong>exactly</strong> what you described, including any mistakes. Tests will tell us if it works.</span>
            </p>
          </Card>
          <div className="flex flex-wrap justify-between gap-3 lg:col-span-2">
            <Button variant="secondary" size="lg" onClick={() => setStep(0)}>
              <ArrowLeft size={20} aria-hidden /> Edit my description
            </Button>
            <Button size="lg" onClick={generate}>
              <Wand2 size={20} aria-hidden /> Yes, that's what I meant. Generate code
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2: code + tests */}
      {step === 2 && (
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Card className="p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold">sales_total.py</h2>
              <AuthorshipLabel kind={authorship} />
            </div>
            <div className="overflow-hidden rounded-xl border border-line">
              <CodeMirror
                value={code}
                height="260px"
                theme={theme === 'light' ? 'light' : 'dark'}
                extensions={[python()]}
                aria-label="Code editor, Python"
                basicSetup={{ highlightActiveLine: true, foldGutter: false }}
                onChange={(v) => {
                  setCode(v)
                  setAuthorship('learner-edited-ai')
                }}
              />
            </div>
            <p className="mt-2 text-sm text-muted">You can edit the code directly. Edits are labelled as yours.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button onClick={run} disabled={!!busy}>
                <Play size={18} aria-hidden /> Run tests
              </Button>
              <Button variant="secondary" onClick={() => { setRevisions((r) => r + 1); setStep(0) }}>
                <ArrowLeft size={18} aria-hidden /> Revise my description
              </Button>
              <Button variant="ghost" onClick={() => setTutorOpen(true)}>
                <HelpCircle size={18} aria-hidden /> Ask the tutor
              </Button>
            </div>
          </Card>

          <Card className="p-4 sm:p-5" aria-live="polite">
            <h2 className="text-xl font-bold">Tests</h2>
            {!tests && !busy && <p className="mt-3 text-muted">Run the tests to see whether the code does what the shop needs.</p>}
            {tests && (
              <>
                <p className={cn('mt-3 text-lg font-bold', allPass ? 'text-success' : 'text-danger')}>
                  {tests.filter((t) => t.pass).length} of {tests.length} passing
                </p>
                <ul className="mt-3 space-y-2">
                  {tests.map((t, i) => (
                    <motion.li key={t.name + runs} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }} className={cn('rounded-xl border p-3', t.pass ? 'border-success/40 bg-success-soft' : 'border-danger/40 bg-danger-soft')}>
                      <p className="flex items-center gap-2 font-semibold">
                        {t.pass ? <CheckCircle2 size={18} className="text-success" aria-label="pass" /> : <XCircle size={18} className="text-danger" aria-label="fail" />}
                        {t.name}
                      </p>
                      <p className="ml-6 font-mono text-sm text-muted">{t.detail}</p>
                    </motion.li>
                  ))}
                </ul>
                {!allPass && (
                  <p className="mt-4 rounded-xl bg-surface-2 p-3">
                    The AI won't fix a logic error you didn't describe. Look at <strong>where total is set to 0</strong>, then revise your description or the code.
                  </p>
                )}
                {allPass && (
                  <Button size="lg" className="mt-4 w-full" onClick={() => setStep(3)}>
                    All tests pass: explain your solution <ArrowRight size={20} aria-hidden />
                  </Button>
                )}
              </>
            )}
          </Card>
        </div>
      )}

      {/* STEP 3: oral explanation check */}
      {step === 3 && (
        <Card className="mx-auto max-w-3xl">
          <Pill tone="primary">Oral explanation check</Pill>
          <h2 className="mt-3 text-2xl font-bold">Explain the key line: why does <code className="rounded bg-surface-2 px-1.5 font-mono">total = 0</code> need to sit before the loop?</h2>
          <p className="mt-2 text-muted">Speak or type. Accents and small transcription errors never count against you.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {oralStt.supported && (
              <Button variant={oralStt.listening ? 'danger' : 'secondary'} onClick={() => (oralStt.listening ? oralStt.stop() : oralStt.start(lang))} aria-pressed={oralStt.listening}>
                <Mic size={18} aria-hidden /> {oralStt.listening ? 'Stop' : 'Speak my answer'}
              </Button>
            )}
            <Button variant="ghost" onClick={() => setOral('If total = 0 is inside the loop it resets on every pass, so only the last amount is kept. It has to start at zero once, before the loop.')}>
              Use sample answer
            </Button>
          </div>
          <SpeechNotice stt={oralStt} />
          <label htmlFor="oral" className="sr-only">Your explanation</label>
          <textarea id="oral" value={oral} onChange={(e) => setOral(e.target.value)} rows={4} className="mt-4 w-full rounded-2xl border-2 border-line bg-surface p-4 text-lg" placeholder="Because…" />
          {oralResult && (
            <div role="status" className={cn('mt-4 rounded-2xl p-4', oralResult === 'ok' ? 'bg-success-soft' : 'bg-amber-soft')}>
              <p className={cn('font-bold', oralResult === 'ok' ? 'text-success' : 'text-amber')}>
                {oralResult === 'ok' ? '✓ Your explanation covers the key idea: the variable resets on every pass.' : 'Partly there. Try mentioning what happens to total on every pass of the loop.'}
              </p>
              <p className="mt-1 text-sm text-muted">Feedback cites your own words: “{oral.slice(0, 80)}{oral.length > 80 ? '…' : ''}”</p>
            </div>
          )}
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            {oralResult === 'ok' ? (
              <Button size="lg" onClick={finish}>
                Record evidence <ArrowRight size={20} aria-hidden />
              </Button>
            ) : (
              <Button size="lg" onClick={checkOral} disabled={oral.trim().length < 10 || !!busy}>
                Check my explanation
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* STEP 4: evidence record */}
      {step === 4 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="mx-auto max-w-3xl border-2 border-teal/40">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-teal text-white">
                <ShieldCheck size={28} aria-hidden />
              </span>
              <div>
                <h2 className="text-2xl font-bold">Loops: Demonstrated</h2>
                <p className="text-muted">Recorded with AI assistance clearly labelled.</p>
              </div>
            </div>
            <table className="mt-6 w-full text-left">
              <caption className="sr-only">Evidence record for this task</caption>
              <tbody className="divide-y divide-line">
                <tr><th scope="row" className="py-3 pr-4 font-semibold">Solution description</th><td className="py-3"><AuthorshipLabel kind="learner" /> <span className="ml-1 text-muted">{revisions} revision{revisions === 1 ? '' : 's'}</span></td></tr>
                <tr><th scope="row" className="py-3 pr-4 font-semibold">Code</th><td className="py-3"><AuthorshipLabel kind={authorship} /></td></tr>
                <tr><th scope="row" className="py-3 pr-4 font-semibold">Tests</th><td className="py-3 text-muted">4 of 4 passing after {runs} run{runs === 1 ? '' : 's'}</td></tr>
                <tr><th scope="row" className="py-3 pr-4 font-semibold">Tutor help</th><td className="py-3 text-muted">{hintLevel ? `Help level ${hintLevel} of 6` : 'None used'}</td></tr>
                <tr><th scope="row" className="py-3 pr-4 font-semibold">Oral check</th><td className="py-3"><Pill tone="success">Passed</Pill></td></tr>
              </tbody>
            </table>
            <p className="mt-5 rounded-xl bg-surface-2 p-4 text-muted">
              To reach <strong className="text-ink">Verified</strong>, you'll also need an unassisted transfer task and a delayed check in about 7 days. Generated code alone never counts as proof.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => nav('/progress')}>
                See my progress <ArrowRight size={20} aria-hidden />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => nav('/home')}>
                Back to home
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      <Tutor open={tutorOpen} onOpenChange={setTutorOpen} ladder={BUILD_LADDER} topic="Loops" onLevel={setHintLevel} graded />
    </div>
  )
}
