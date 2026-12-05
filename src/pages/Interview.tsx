import { useCallback, useState } from 'react'
import { ArrowRight, Mic, RotateCcw, Square, Timer, MessagesSquare, Sparkles } from 'lucide-react'
import { Button, Card, Loading, PageHeader, Pill } from '../components/ui'
import { Segmented } from '../components/A11yPanel'
import { useSTT } from '../hooks/useSpeech'
import { SpeechNotice } from '../components/SpeechNotice'
import { delay, streamText } from '../mock/api'

const QUESTIONS = {
  technical: [
    'A client sends you a CSV of 5,000 orders every morning. Talk me through how you would write a script that totals the sales and skips refunds.',
    'Your script prints the wrong total: it only shows the last order. What would you check first?',
  ],
  behavioural: [
    'Tell me about a time you got stuck on a problem. What did you do? (Situation, Task, Action, Result)',
    'Describe a time you received critical feedback. How did you respond?',
  ],
}

const SAMPLE = 'I would read the file with csv reader, then loop over each row, convert the amount to a number, and if it is positive add it to a total that starts at zero before the loop. At the end I print the total.'

/** AI mock interview (FR-17). Text or voice; no timer unless switched on; feedback cites the learner's own words. */
export function Interview() {
  const [kind, setKind] = useState<'technical' | 'behavioural'>('technical')
  const [qi, setQi] = useState(0)
  const [answer, setAnswer] = useState('')
  const [busy, setBusy] = useState(false)
  const [fb, setFb] = useState<string | null>(null)
  const [timerOn, setTimerOn] = useState(false)
  const stt = useSTT(useCallback((t: string) => setAnswer(t), []))
  const q = QUESTIONS[kind][qi % 2]

  const getFeedback = async () => {
    stt.stop()
    setBusy(true)
    setFb('')
    await delay(600)
    const quote = answer.split(/[.,]/)[0].trim()
    const text =
      kind === 'technical'
        ? `Strong structure: you named the steps in order. You said “${quote}”: good, that shows you know where the data comes from. One improvement: mention how you'd handle a bad row (for example, an empty amount) so the script doesn't crash. Second: say how you'd test it, e.g. with a small file where you already know the right total.`
        : `You described the situation clearly: “${quote}”. One improvement: finish with the Result. What changed because of your action? A number or concrete outcome makes it memorable.`
    setBusy(false)
    for await (const c of streamText(text, 14)) setFb(c)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="Interview mode" title="Practise a junior developer interview">
        Answer by voice or text, in Bangla or English. Take your time; there's no timer unless you want one. Feedback is about content, structure and clarity, never your accent or voice.
      </PageHeader>
      <Card>
        <div className="grid gap-2 sm:grid-cols-2">
          <Segmented<'technical' | 'behavioural'>
            label="Interview type"
            value={kind}
            onChange={(v) => { setKind(v); setQi(0); setAnswer(''); setFb(null) }}
            options={[{ value: 'technical', label: 'Technical' }, { value: 'behavioural', label: 'Behavioural' }]}
          />
          <Segmented<'off' | 'on'>
            label="Timer"
            value={timerOn ? 'on' : 'off'}
            onChange={(v) => setTimerOn(v === 'on')}
            options={[{ value: 'off', label: 'No timer' }, { value: 'on', label: '3 min' }]}
          />
        </div>
        <div className="mt-6 flex gap-4 rounded-2xl bg-surface-2 p-5">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary"><MessagesSquare size={22} aria-hidden /></span>
          <div>
            <p className="text-sm font-bold text-muted">Interviewer · question {qi + 1}</p>
            <p className="mt-1 text-lg font-semibold">{q}</p>
            {timerOn && <Pill tone="amber" className="mt-2"><Timer size={14} aria-hidden /> 3:00 suggested</Pill>}
          </div>
        </div>
        <label htmlFor="ia" className="mt-6 block font-semibold">Your answer</label>
        <textarea id="ia" value={answer} onChange={(e) => setAnswer(e.target.value)} rows={5} className="mt-2 w-full rounded-2xl border-2 border-line bg-surface p-4 text-lg" placeholder="Think out loud…" />
        <div className="mt-3 flex flex-wrap gap-2">
          {stt.supported && (
            <Button variant={stt.listening ? 'danger' : 'secondary'} onClick={() => (stt.listening ? stt.stop() : stt.start())} aria-pressed={stt.listening}>
              {stt.listening ? <Square size={18} aria-hidden /> : <Mic size={18} aria-hidden />} {stt.listening ? 'Stop' : 'Answer by voice'}
            </Button>
          )}
          <Button variant="ghost" onClick={() => setAnswer(kind === 'technical' ? SAMPLE : 'In my second year I got stuck on a group project because our code kept crashing. I asked a senior for a code review and we found the bug together.')}>Use sample answer</Button>
          <Button variant="ghost" onClick={() => { setAnswer(''); setFb(null) }}><RotateCcw size={16} aria-hidden /> Re-answer</Button>
        </div>
        <SpeechNotice stt={stt} />
        <div className="mt-6 flex justify-end">
          <Button size="lg" disabled={answer.trim().length < 20 || busy} onClick={getFeedback}>
            Get feedback <ArrowRight size={20} aria-hidden />
          </Button>
        </div>
        {busy && <div className="mt-4"><Loading label="Reading your answer against the rubric…" /></div>}
        {fb !== null && !busy && (
          <div className="mt-6 rounded-2xl border border-primary/30 bg-primary-soft p-5" aria-live="polite">
            <p className="flex items-center gap-2 font-bold text-primary"><Sparkles size={18} aria-hidden /> Feedback</p>
            <p className="mt-2 text-lg">{fb}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Pill tone="teal">Content ●●●○</Pill>
              <Pill tone="teal">Structure ●●●●</Pill>
              <Pill tone="teal">Clarity ●●●○</Pill>
            </div>
            <p className="mt-3 text-sm text-muted">Weak spot “error handling” added to your review queue. Results stay private unless you share them.</p>
            <Button className="mt-4" variant="secondary" onClick={() => { setQi(qi + 1); setAnswer(''); setFb(null) }}>
              Next question <ArrowRight size={18} aria-hidden />
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}
