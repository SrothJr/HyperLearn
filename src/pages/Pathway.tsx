import { useNavigate } from 'react-router'
import { ArrowRight, Briefcase, GraduationCap, Info, Lock, TrendingUp, Trophy, Download } from 'lucide-react'
import { useState } from 'react'
import { Button, Card, PageHeader, Pill, StateBadge, Bar } from '../components/ui'
import { COMPETENCIES, DEMAND_SNAPSHOT, compById } from '../mock/data'
import { useProgress } from '../store/progress'
import { cn } from '../lib/cn'
import { delay } from '../mock/api'

function OfflineButton({ title }: { title: string }) {
  const [s, setS] = useState<'idle' | 'busy' | 'done'>('idle')
  return (
    <Button
      variant="ghost"
      size="sm"
      disabled={s !== 'idle'}
      aria-label={s === 'done' ? `${title} saved for offline use` : `Download ${title} for offline use`}
      onClick={async () => {
        setS('busy')
        await delay(1400)
        setS('done')
      }}
    >
      <Download size={16} aria-hidden /> {s === 'idle' ? 'Save offline · 0.8 MB' : s === 'busy' ? 'Saving…' : 'Available offline ✓'}
    </Button>
  )
}

export function Pathway() {
  const comps = useProgress((s) => s.comps)
  const nav = useNavigate()
  const totalMin = COMPETENCIES.reduce((a, c) => a + c.minutes, 0)

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader eyebrow="My path" title="Junior Automation Developer">
        6 skills · about {Math.round(totalMin / 60)} hours of focused practice · ends in a capstone project and a verifiable credential.
      </PageHeader>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card className="p-4 sm:p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-muted"><TrendingUp size={16} aria-hidden /> Market demand</p>
          <p className="mt-1 font-display text-2xl font-bold">62% <span className="text-base font-semibold text-success">▲ 8 pts</span></p>
          <p className="text-sm text-muted">of junior tech postings ask for these skills</p>
        </Card>
        <Card className="p-4 sm:p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-muted"><GraduationCap size={16} aria-hidden /> Framework</p>
          <p className="mt-1 font-display text-2xl font-bold">BNQF 4–5</p>
          <p className="text-sm text-muted">Mapped to NSDA standards & ESCO</p>
        </Card>
        <Card className="p-4 sm:p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-muted"><Briefcase size={16} aria-hidden /> Leads to</p>
          <p className="mt-1 font-semibold">Automation developer, junior Python developer, freelance scripting</p>
        </Card>
      </div>

      <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[1.4rem] before:top-6 before:w-1 before:rounded-full before:bg-line sm:before:left-[1.65rem]">
        {COMPETENCIES.map((c, i) => {
          const s = comps[c.id]
          const active = s.state === 'attempted' || s.state === 'ready'
          const done = s.state === 'demonstrated' || s.state === 'verified'
          return (
            <li key={c.id} className="relative pl-14 sm:pl-16">
              <span
                aria-hidden
                className={cn(
                  'absolute left-0 top-5 flex h-12 w-12 items-center justify-center rounded-2xl font-display text-lg font-bold sm:h-14 sm:w-14',
                  done ? 'bg-teal text-white' : active ? 'bg-primary text-on-primary ring-4 ring-primary/25' : 'border-2 border-line bg-surface text-muted',
                )}
              >
                {s.state === 'locked' ? <Lock size={18} /> : i + 1}
              </span>
              <Card className={cn(active && 'border-2 border-primary/50')}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">{c.title}</h2>
                    <p className="mt-1 text-muted">{c.why}</p>
                  </div>
                  <StateBadge state={s.state} />
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-1 flex justify-between text-sm font-semibold">
                      <span>Mastery estimate</span>
                      <span>{Math.round(s.mastery * 100)}%</span>
                    </div>
                    <Bar value={s.mastery} label={`${c.title} mastery ${Math.round(s.mastery * 100)}%`} tone={done ? 'teal' : 'primary'} />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-sm font-semibold">
                      <span>Requested in postings</span>
                      <span>{c.demand}%</span>
                    </div>
                    <Bar value={c.demand / 100} label={`${c.title} requested in ${c.demand}% of postings`} tone="amber" />
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Pill>{c.bnqf}</Pill>
                  <Pill>{c.esco}</Pill>
                  <Pill>~{c.minutes} min</Pill>
                </div>
                <p className="mt-3 text-sm text-muted">
                  {c.prereq ? <>Builds on <strong className="text-ink">{compById(c.prereq).short}</strong>. </> : 'No prerequisites. '}
                  Leads to: {c.roles.join(', ')}.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {active && (
                    <Button onClick={() => nav('/session')}>
                      Continue <ArrowRight size={18} aria-hidden />
                    </Button>
                  )}
                  {done && (
                    <Button variant="soft" onClick={() => nav('/review')}>
                      Review
                    </Button>
                  )}
                  {s.state === 'locked' && <span className="text-sm font-semibold text-muted">Unlocks after {compById(c.prereq!).short}. You can still preview it.</span>}
                  {!done && <OfflineButton title={c.title} />}
                </div>
              </Card>
            </li>
          )
        })}
        <li className="relative pl-14 sm:pl-16">
          <span aria-hidden className="absolute left-0 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-amber sm:h-14 sm:w-14">
            <Trophy size={22} />
          </span>
          <Card className="border-2 border-dashed border-amber/40">
            <Pill tone="amber">Capstone</Pill>
            <h2 className="mt-2 text-xl font-bold">Invoice tidy-up bot for a Dhaka retailer</h2>
            <p className="mt-1 text-muted">
              A real brief co-designed with an employer partner: read a messy sales CSV, flag refunds, and email a daily summary. Assessed with a rubric, tests, peer review and an oral explanation.
            </p>
            <p className="mt-3 text-sm font-semibold text-muted">Earns: Open Badges 3.0 pathway credential</p>
          </Card>
        </li>
      </ol>
      <p className="mt-6 flex items-center gap-2 text-sm text-muted">
        <Info size={16} aria-hidden /> {DEMAND_SNAPSHOT}. Curriculum changes from demand data are always approved by a human curriculum owner.
      </p>
    </div>
  )
}
