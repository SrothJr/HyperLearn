import { Link } from 'react-router'
import { Award, Bot, Clock, History, Sparkles, Target, ThumbsDown, ThumbsUp } from 'lucide-react'
import { Card, PageHeader, Pill, StateBadge, Bar, Ring } from '../components/ui'
import { COMPETENCIES } from '../mock/data'
import { useProgress } from '../store/progress'

const SEED_ADAPTATIONS = [
  {
    id: 's1',
    at: Date.now() - 86400000 * 6,
    title: 'Placed at Loops (skipped Basics and Conditions)',
    reason: 'Diagnostic: confident, correct answers on variables and if/else',
    evidence: ['2 of 2 prerequisite items correct, confidence 4/5'],
    accepted: true,
  },
  {
    id: 's2',
    at: Date.now() - 86400000 * 3,
    title: 'Worked example shown before practice on if/else',
    reason: 'Hint level 3+ on two in a row',
    evidence: ['Accuracy rose from 50% to 100% afterwards'],
    accepted: true,
  },
]

export function Progress() {
  const { comps, adaptations, weekly, focusMinutes } = useProgress()
  const all = [...adaptations, ...SEED_ADAPTATIONS]
  const counts = {
    attempted: COMPETENCIES.filter((c) => comps[c.id].state === 'attempted').length,
    demonstrated: COMPETENCIES.filter((c) => comps[c.id].state === 'demonstrated').length,
    verified: COMPETENCIES.filter((c) => comps[c.id].state === 'verified').length,
  }

  // Calibration chart data: confidence vs accuracy per competency
  const calib = COMPETENCIES.filter((c) => comps[c.id].mastery > 0).map((c) => ({
    name: c.short,
    conf: Math.min(1, comps[c.id].confidence || comps[c.id].mastery + 0.08),
    acc: comps[c.id].mastery,
  }))

  return (
    <div>
      <PageHeader eyebrow="Progress" title="What you can do, with the evidence">
        Three distinct states: <strong className="text-ink">attempted</strong>, <strong className="text-ink">demonstrated</strong> (you've shown it), and <strong className="text-ink">verified</strong> (shown independently, again, later).
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Attempted', v: counts.attempted, tone: 'text-amber' },
          { label: 'Demonstrated', v: counts.demonstrated, tone: 'text-teal' },
          { label: 'Verified', v: counts.verified, tone: 'text-success' },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <p className="font-semibold text-muted">{s.label}</p>
            <p className={`font-display text-4xl font-bold ${s.tone}`}>{s.v}</p>
            <p className="text-sm text-muted">of {COMPETENCIES.length} skills</p>
          </Card>
        ))}
        <Card className="flex items-center gap-4 p-5">
          <Ring value={weekly.blocksDone / weekly.blocksGoal} size={72} stroke={9} label={`Weekly goal ${weekly.blocksDone} of ${weekly.blocksGoal}`} />
          <div>
            <p className="flex items-center gap-1 font-semibold text-muted"><Target size={16} aria-hidden /> Weekly goal</p>
            <p className="font-display text-2xl font-bold">{weekly.blocksDone}/{weekly.blocksGoal} blocks</p>
            <p className="flex items-center gap-1 text-sm text-muted"><Clock size={14} aria-hidden /> {focusMinutes} focused min</p>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <h2 className="text-xl font-bold">Skills</h2>
          <ul className="mt-4 divide-y divide-line">
            {COMPETENCIES.map((c) => {
              const s = comps[c.id]
              return (
                <li key={c.id} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="flex flex-wrap items-center gap-2 font-semibold">
                      {c.title}
                      {s.aiAssisted && (
                        <Pill tone="amber" className="!py-0.5 !text-xs"><Bot size={12} aria-hidden /> AI-assisted</Pill>
                      )}
                    </p>
                    <div className="mt-2 max-w-md"><Bar value={s.mastery} label={`${c.title} mastery ${Math.round(s.mastery * 100)}%`} tone={s.state === 'demonstrated' ? 'teal' : 'primary'} /></div>
                  </div>
                  <StateBadge state={s.state} />
                </li>
              )
            })}
          </ul>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-bold">Confidence vs results</h2>
            <p className="mt-1 text-sm text-muted">Knowing what you know is a skill too. Bars close together mean good calibration.</p>
            <ul className="mt-4 space-y-4">
              {calib.map((d) => (
                <li key={d.name}>
                  <p className="mb-1 flex justify-between text-sm font-semibold">
                    <span>{d.name}</span>
                    <span className="text-muted">conf {Math.round(d.conf * 100)}% · result {Math.round(d.acc * 100)}%</span>
                  </p>
                  <div className="space-y-1">
                    <Bar value={d.conf} label={`${d.name} confidence ${Math.round(d.conf * 100)}%`} tone="amber" />
                    <Bar value={d.acc} label={`${d.name} result ${Math.round(d.acc * 100)}%`} tone="teal" />
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-4 text-sm text-muted">
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-amber" aria-hidden /> Confidence</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-teal" aria-hidden /> Result</span>
            </div>
          </Card>
          <Card>
            <h2 className="flex items-center gap-2 text-xl font-bold"><Award size={20} className="text-amber" aria-hidden /> Credentials</h2>
            <p className="mt-2 text-muted">Python Basics badge earned. Loops badge unlocks after verification.</p>
            <Link to="/portfolio" className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Open portfolio →</Link>
          </Card>
        </div>
      </div>

      <Card className="mt-6">
        <h2 className="flex items-center gap-2 text-xl font-bold"><History size={20} aria-hidden /> How HyperLearn adapted for you</h2>
        <p className="mt-1 text-muted">Every change, the reason, and what you decided. Nothing happens silently.</p>
        <ol className="mt-4 space-y-3">
          {all.map((a) => (
            <li key={a.id} className="rounded-2xl border border-line p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="flex items-center gap-2 font-semibold"><Sparkles size={16} className="text-primary" aria-hidden /> {a.title}</p>
                {a.accepted === true && <Pill tone="success"><ThumbsUp size={14} aria-hidden /> Accepted</Pill>}
                {a.accepted === false && <Pill><ThumbsDown size={14} aria-hidden /> You chose differently</Pill>}
                {a.accepted === null && <Pill tone="amber">Pending</Pill>}
              </div>
              <p className="mt-1 text-muted">{a.reason}</p>
              <p className="mt-1 text-sm text-muted">Evidence: {a.evidence.join(' · ')} · {new Date(a.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</p>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  )
}
