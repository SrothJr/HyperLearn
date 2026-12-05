import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AlertDialog } from 'radix-ui'
import { Download, Trash2, SlidersHorizontal, Activity, Ban, ShieldCheck } from 'lucide-react'
import { Button, Card, PageHeader } from '../components/ui'
import { PrefSwitch } from '../components/A11yPanel'
import { usePrefs } from '../store/prefs'
import { useProgress } from '../store/progress'
import { COMPETENCIES } from '../mock/data'

export function DataPage() {
  const nav = useNavigate()
  const prefs = usePrefs()
  const progress = useProgress()
  const [consent, setConsent] = useState({ personalization: true, voice: true, research: false, mentor: true, guardian: false, portfolio: true })
  const c = (k: keyof typeof consent) => (v: boolean) => setConsent((s) => ({ ...s, [k]: v }))

  const exportData = () => {
    const { set: _s, reset: _r, ...p } = prefs
    void _s
    void _r
    const data = {
      exportedAt: new Date().toISOString(),
      preferences: p,
      learningEvidence: { competencies: progress.comps, adaptations: progress.adaptations, weekly: progress.weekly },
      reflections: progress.reflections,
      consents: consent,
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'hyperlearn-my-data.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader eyebrow="My data" title="What HyperLearn knows about you, and why">
        Your learning data belongs to you. We collect only what learning needs, and you can see, change, export or delete all of it.
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="flex items-center gap-2 text-xl font-bold"><SlidersHorizontal size={20} className="text-primary" aria-hidden /> Preferences you set</h2>
          <p className="mt-1 text-sm text-muted">Stored separately from evidence. A preference is never treated as evidence about you.</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[
              ['Language', prefs.lang === 'bn' ? 'বাংলা' : 'English'],
              ['Focus block', `${prefs.blockMinutes} min`],
              ['Read-aloud', prefs.readAloud ? 'On' : 'Off'],
              ['Speech input', prefs.speechInput ? 'On' : 'Off'],
              ['Font', prefs.font],
              ['Nudges', prefs.nudges],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-surface-2 p-3">
                <dt className="text-muted">{k}</dt>
                <dd className="font-semibold capitalize">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 text-xl font-bold"><Activity size={20} className="text-teal" aria-hidden /> Evidence we observed</h2>
          <p className="mt-1 text-sm text-muted">Recent learning evidence only. It fades over time and is never a label.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {COMPETENCIES.filter((x) => progress.comps[x.id].mastery > 0).map((x) => (
              <li key={x.id} className="flex justify-between rounded-xl bg-surface-2 p-3">
                <span>{x.short}: mastery estimate</span>
                <span className="font-semibold">{Math.round(progress.comps[x.id].mastery * 100)}%</span>
              </li>
            ))}
            <li className="flex justify-between rounded-xl bg-surface-2 p-3"><span>Adaptations shown</span><span className="font-semibold">{progress.adaptations.length + 2}</span></li>
            <li className="flex justify-between rounded-xl bg-surface-2 p-3"><span>Private reflections</span><span className="font-semibold">{progress.reflections.length} (only you)</span></li>
          </ul>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 text-xl font-bold"><ShieldCheck size={20} className="text-success" aria-hidden /> Consent, one by one</h2>
          <p className="mt-1 text-sm text-muted">Turning any of these off never blocks core learning.</p>
          <div className="mt-2 divide-y divide-line">
            <PrefSwitch id="c-p" label="Personalised recommendations" hint="Off = a fixed sequence for everyone" checked={consent.personalization} onChange={c('personalization')} />
            <PrefSwitch id="c-v" label="Voice processing" hint="Audio is deleted right after transcription" checked={consent.voice} onChange={c('voice')} />
            <PrefSwitch id="c-r" label="Research & experiments" hint="Pseudonymised; only compares proven-safe variants" checked={consent.research} onChange={c('research')} />
            <PrefSwitch id="c-m" label="Share progress with my mentor" hint="Never reflections or tutor chats" checked={consent.mentor} onChange={c('mentor')} />
            <PrefSwitch id="c-g" label="Share with a guardian" checked={consent.guardian} onChange={c('guardian')} />
            <PrefSwitch id="c-pf" label="Public portfolio" checked={consent.portfolio} onChange={c('portfolio')} />
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold">Never collected</h2>
          <ul className="mt-3 space-y-2">
            {['Webcam, face or emotion data', 'Diagnoses or condition labels', 'Exact location (region only, optional)', 'Data for advertising'].map((x) => (
              <li key={x} className="flex items-center gap-2"><Ban size={16} className="text-danger" aria-hidden /> {x}</li>
            ))}
          </ul>
          <h2 className="mt-8 text-xl font-bold">Your copy, your choice</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={exportData}>
              <Download size={18} aria-hidden /> Export my data (JSON)
            </Button>
            <AlertDialog.Root>
              <AlertDialog.Trigger asChild>
                <Button variant="danger">
                  <Trash2 size={18} aria-hidden /> Delete my data
                </Button>
              </AlertDialog.Trigger>
              <AlertDialog.Portal>
                <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
                <AlertDialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-line bg-surface p-6 shadow-2xl">
                  <AlertDialog.Title className="text-xl font-bold">Delete all your data?</AlertDialog.Title>
                  <AlertDialog.Description className="mt-2 text-muted">
                    This removes your preferences, progress, reflections and credentials from this device. In the full product, deletion completes on our servers within 30 days.
                  </AlertDialog.Description>
                  <div className="mt-6 flex justify-end gap-3">
                    <AlertDialog.Cancel asChild>
                      <Button variant="secondary">Cancel</Button>
                    </AlertDialog.Cancel>
                    <AlertDialog.Action asChild>
                      <Button
                        variant="danger"
                        onClick={() => {
                          progress.resetAll()
                          prefs.reset()
                          nav('/')
                        }}
                      >
                        Yes, delete everything
                      </Button>
                    </AlertDialog.Action>
                  </div>
                </AlertDialog.Content>
              </AlertDialog.Portal>
            </AlertDialog.Root>
          </div>
        </Card>
      </div>
    </div>
  )
}
