import { useState } from 'react'
import { Collapsible } from 'radix-ui'
import { AlertCircle, Ban, Check, ChevronDown, Eye, Lock, MessageSquare, ClipboardList, Gauge, ThumbsDown, ThumbsUp, Users, FlaskConical } from 'lucide-react'
import { Button, Card, PageHeader, Pill } from '../components/ui'
import { COHORT, COMPETENCIES, HELD_ITEMS, MENTOR_ALERTS, MISCONCEPTIONS } from '../mock/data'
import { sendMentorAction } from '../mock/api'
import { cn } from '../lib/cn'

function cellStyle(v: number) {
  // Sequential single-hue scale (teal), text colour flips for contrast
  if (v === 0) return { background: 'var(--surface-2)', color: 'var(--ink-muted)' }
  const strong = v > 0.5
  const pct = Math.round(strong ? 86 + (v - 0.5) * 28 : 8 + v * 44)
  return {
    background: `color-mix(in oklab, var(--teal) ${pct}%, var(--surface))`,
    color: strong ? 'var(--surface)' : 'var(--ink)',
  }
}

function ActionButton({ label, Icon }: { label: string; Icon: typeof Check }) {
  const [s, setS] = useState<'idle' | 'busy' | 'done'>('idle')
  return (
    <Button
      variant={s === 'done' ? 'soft' : 'secondary'}
      size="sm"
      disabled={s !== 'idle'}
      onClick={async () => {
        setS('busy')
        await sendMentorAction()
        setS('done')
      }}
    >
      {s === 'done' ? <Check size={16} aria-hidden /> : <Icon size={16} aria-hidden />} {s === 'busy' ? 'Sending…' : s === 'done' ? 'Done' : label}
    </Button>
  )
}

function Alert({ a }: { a: (typeof MENTOR_ALERTS)[number] }) {
  const [rating, setRating] = useState<'yes' | 'no' | null>(null)
  return (
    <li className="rounded-2xl border border-line p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="flex items-center gap-2 font-bold"><AlertCircle size={18} className="text-amber" aria-hidden /> {a.learner}</p>
          <p className="text-sm font-semibold text-muted">{a.kind}</p>
        </div>
        <Pill tone="amber">Needs a human</Pill>
      </div>
      <p className="mt-3 text-lg">{a.summary}</p>
      <Collapsible.Root className="mt-3 rounded-xl bg-surface-2">
        <Collapsible.Trigger className="group flex min-h-11 w-full items-center gap-2 px-3 text-left font-semibold">
          <Eye size={16} aria-hidden /> <span className="flex-1">Show the evidence behind this alert</span>
          <ChevronDown size={16} className="transition-transform group-data-[state=open]:rotate-180" aria-hidden />
        </Collapsible.Trigger>
        <Collapsible.Content className="px-3 pb-3">
          <ol className="space-y-1 border-l-2 border-line pl-4 text-muted">
            {a.evidence.map((e) => <li key={e}>{e}</li>)}
          </ol>
        </Collapsible.Content>
      </Collapsible.Root>
      <p className="mt-3 text-sm"><strong>Suggested action:</strong> {a.suggestion}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <ActionButton label="Message" Icon={MessageSquare} />
        <ActionButton label="Assign task" Icon={ClipboardList} />
        <ActionButton label="Adjust pace" Icon={Gauge} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3 text-sm">
        <span className="text-muted">Was this alert useful?</span>
        <Button variant={rating === 'yes' ? 'soft' : 'ghost'} size="sm" aria-pressed={rating === 'yes'} onClick={() => setRating('yes')}><ThumbsUp size={14} aria-hidden /> Yes</Button>
        <Button variant={rating === 'no' ? 'soft' : 'ghost'} size="sm" aria-pressed={rating === 'no'} onClick={() => setRating('no')}><ThumbsDown size={14} aria-hidden /> No</Button>
        {rating && <span className="text-muted" role="status">Thanks. This tunes future alert thresholds.</span>}
      </div>
    </li>
  )
}

function HeldItem({ it }: { it: (typeof HELD_ITEMS)[number] }) {
  const [state, setState] = useState<'held' | 'approved' | 'disabled'>('held')
  return (
    <li className={cn('rounded-2xl border p-4', state === 'disabled' ? 'border-danger/40 bg-danger-soft' : state === 'approved' ? 'border-success/40 bg-success-soft' : 'border-line')}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm font-bold">{it.id} · {it.comp}</p>
        <Pill tone={state === 'held' ? 'amber' : state === 'approved' ? 'success' : 'danger'}>{state === 'held' ? 'Held for review' : state === 'approved' ? 'Approved' : 'Disabled for cohort'}</Pill>
      </div>
      <p className="mt-2">“{it.prompt}”</p>
      <p className="mt-1 text-sm text-muted">{it.reason}</p>
      {state === 'held' && (
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" variant="soft" onClick={() => setState('approved')}><Check size={16} aria-hidden /> Approve</Button>
          <Button size="sm" variant="danger" onClick={() => setState('disabled')}><Ban size={16} aria-hidden /> Disable for whole cohort</Button>
        </div>
      )}
    </li>
  )
}

export function Mentor() {
  return (
    <div>
      <PageHeader eyebrow="Mentor view · Cohort: DIU Python Evening, 10 learners" title="Where your cohort needs you">
        AI flags patterns. You decide what happens. Alerts describe learning evidence, never conditions.
      </PageHeader>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { l: 'Active this week', v: '8 / 10', Icon: Users },
          { l: 'Avg. loops mastery', v: '50%', Icon: Gauge },
          { l: 'Open alerts', v: String(MENTOR_ALERTS.length), Icon: AlertCircle },
          { l: 'Items held for review', v: String(HELD_ITEMS.length), Icon: FlaskConical },
        ].map((s) => (
          <Card key={s.l} className="p-5">
            <p className="flex items-center gap-2 font-semibold text-muted"><s.Icon size={16} aria-hidden /> {s.l}</p>
            <p className="mt-1 font-display text-3xl font-bold">{s.v}</p>
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold">Competency heatmap</h2>
          <p className="text-sm text-muted">Mastery estimate per learner and skill</p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-1 text-center">
            <caption className="sr-only">Mastery estimates: rows are learners, columns are competencies, values are percentages</caption>
            <thead>
              <tr>
                <th scope="col" className="p-2 text-left font-semibold text-muted">Learner</th>
                {COMPETENCIES.map((c) => (
                  <th key={c.id} scope="col" className="p-2 text-sm font-semibold text-muted">{c.short}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COHORT.map((r) => (
                <tr key={r.name}>
                  <th scope="row" className="whitespace-nowrap p-2 text-left font-semibold">{r.name}</th>
                  {r.m.map((v, i) => (
                    <td key={i} className="rounded-lg p-2 font-mono text-sm font-bold tabular-nums" style={cellStyle(v)}>
                      {v === 0 ? '—' : Math.round(v * 100)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm text-muted" aria-hidden>
          <span>0%</span>
          <span className="h-3 w-40 rounded-full" style={{ background: 'linear-gradient(90deg, color-mix(in oklab, var(--teal) 15%, var(--surface)), var(--teal))' }} />
          <span>100%</span>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="al-h">
          <Card>
            <h2 id="al-h" className="text-xl font-bold">Alerts</h2>
            <ul className="mt-4 space-y-4">
              {MENTOR_ALERTS.map((a) => <Alert key={a.id} a={a} />)}
            </ul>
          </Card>
        </section>
        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-bold">Common misconceptions</h2>
            <ul className="mt-4 space-y-3">
              {MISCONCEPTIONS.map((m) => (
                <li key={m.tag} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{m.tag}</p>
                    <p className="text-sm text-muted">{m.comp}</p>
                  </div>
                  <Pill tone="primary">{m.learners} learners</Pill>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="text-xl font-bold">AI-generated items held for review</h2>
            <p className="mt-1 text-sm text-muted">Flagged by the validation pipeline or by unusual answer patterns.</p>
            <ul className="mt-4 space-y-3">
              {HELD_ITEMS.map((it) => <HeldItem key={it.id} it={it} />)}
            </ul>
          </Card>
          <Card className="bg-surface-2">
            <p className="flex items-center gap-2 font-bold"><Lock size={16} aria-hidden /> What you can't see</p>
            <p className="mt-1 text-sm text-muted">Private reflections, tutor conversations and any self-disclosed support needs are never shown to mentors unless the learner chooses to share.</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
