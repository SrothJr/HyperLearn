import { useState } from 'react'
import { useParams } from 'react-router'
import { Collapsible } from 'radix-ui'
import { motion } from 'motion/react'
import { CheckCircle2, ChevronDown, ShieldCheck, Code2 } from 'lucide-react'
import { Button, Card, Loading, Pill } from '../components/ui'
import { BadgeArt } from './Portfolio'
import { verifyBadge } from '../mock/api'

export function Verify() {
  const { id = '' } = useParams()
  const isLoops = id.includes('loops')
  const title = isLoops ? 'Python Loops' : 'Python Basics'
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')
  const [checks, setChecks] = useState<string[]>([])

  const credential = {
    '@context': ['https://www.w3.org/ns/credentials/v2', 'https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json'],
    id: `https://hyperlearn.app/credentials/${id}`,
    type: ['VerifiableCredential', 'OpenBadgeCredential'],
    issuer: { id: 'did:web:hyperlearn.app', type: ['Profile'], name: 'HyperLearn Academy, Dhaka' },
    validFrom: isLoops ? '2026-12-12T00:00:00Z' : '2026-11-29T00:00:00Z',
    credentialSubject: {
      type: ['AchievementSubject'],
      achievement: {
        type: ['Achievement'],
        name: title,
        criteria: { narrative: 'Independent transfer task, delayed check after 7+ days, and oral explanation check. AI-assisted work is labelled.' },
        alignment: [{ targetName: 'BNQF Level 4' }, { targetName: 'ESCO: Python (computer programming)' }],
      },
    },
    evidence: [{ id: `https://hyperlearn.app/evidence/${id}`, name: 'Project, tests and oral check' }],
  }

  return (
    <div className="mx-auto max-w-3xl">
      <p className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">Credential verification</p>
      <h1 tabIndex={-1} data-page-title className="text-3xl font-bold sm:text-4xl">
        Verify a HyperLearn credential
      </h1>
      <p className="mt-3 text-lg text-muted">Employers: check this badge's issuer, date, criteria and evidence. No account needed.</p>

      <Card className="mt-8 p-6 sm:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <BadgeArt title={title} size={128} />
          <div className="flex-1">
            <div className="flex flex-wrap gap-2">
              <Pill tone="primary">Open Badges 3.0</Pill>
              <Pill>W3C Verifiable Credential</Pill>
            </div>
            <h2 className="mt-3 text-2xl font-bold">{title}</h2>
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              <div><dt className="text-sm font-semibold text-muted">Recipient</dt><dd className="font-semibold">Nadia R.</dd></div>
              <div><dt className="text-sm font-semibold text-muted">Issuer</dt><dd className="font-semibold">HyperLearn Academy, Dhaka</dd></div>
              <div><dt className="text-sm font-semibold text-muted">Issued</dt><dd className="font-semibold">{isLoops ? '12 Dec 2026 (preview)' : '29 Nov 2026'}</dd></div>
              <div><dt className="text-sm font-semibold text-muted">Framework</dt><dd className="font-semibold">BNQF Level 4 · ESCO</dd></div>
            </dl>
            <p className="mt-4 text-sm font-semibold text-muted">Criteria</p>
            <p>Independent transfer task, a delayed check after 7+ days, and an oral explanation check. AI-assisted work is labelled.</p>
          </div>
        </div>

        <div className="mt-8 border-t border-line pt-6">
          {state === 'idle' && (
            <Button
              size="lg"
              className="w-full"
              onClick={async () => {
                setState('busy')
                const r = await verifyBadge()
                setChecks(r.checks)
                setState('done')
              }}
            >
              <ShieldCheck size={20} aria-hidden /> Verify this credential
            </Button>
          )}
          {state === 'busy' && <Loading label="Checking signature, issuer and revocation status…" />}
          {state === 'done' && (
            <div role="status">
              <motion.p initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-2 text-xl font-bold text-success">
                <CheckCircle2 aria-hidden /> Verified credential
              </motion.p>
              <ul className="mt-3 space-y-2">
                {checks.map((c, i) => (
                  <motion.li key={c} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 * i }} className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-success" aria-hidden /> {c}
                  </motion.li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">Evidence: <a className="font-semibold text-primary underline" href="#evidence">project, test results and oral check transcript</a> (shared by the learner)</p>
            </div>
          )}
        </div>

        <Collapsible.Root className="mt-6">
          <Collapsible.Trigger className="group inline-flex min-h-11 items-center gap-2 font-semibold text-primary">
            <Code2 size={18} aria-hidden /> View raw credential (JSON-LD)
            <ChevronDown size={16} className="transition-transform group-data-[state=open]:rotate-180" aria-hidden />
          </Collapsible.Trigger>
          <Collapsible.Content>
            <pre className="mt-3 max-h-80 overflow-auto rounded-xl bg-surface-2 p-4 font-mono text-sm">{JSON.stringify(credential, null, 2)}</pre>
          </Collapsible.Content>
        </Collapsible.Root>
      </Card>
    </div>
  )
}
