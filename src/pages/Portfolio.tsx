import { useState } from 'react'
import { Link } from 'react-router'
import { Award, Copy, ExternalLink, Globe, Lock, ShieldCheck, FileCode2, Users } from 'lucide-react'
import { AuthorshipLabel, Button, Card, PageHeader, Pill } from '../components/ui'
import { PrefSwitch } from '../components/A11yPanel'
import { useProgress } from '../store/progress'

export function BadgeArt({ title, earned = true, size = 96 }: { title: string; earned?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`${title} badge${earned ? '' : ' (not yet earned)'}`} className={earned ? '' : 'opacity-40 grayscale'}>
      <defs>
        <linearGradient id={`b-${title}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
      </defs>
      <path d="M50 4 L90 27 L90 73 L50 96 L10 73 L10 27 Z" fill={`url(#b-${title})`} />
      <path d="M50 14 L81 32 L81 68 L50 86 L19 68 L19 32 Z" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      <text x="50" y="47" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Lexend">{title.split(' ')[0]}</text>
      <text x="50" y="62" textAnchor="middle" fontSize="9" fill="#fff" fontFamily="Lexend">{title.split(' ').slice(1).join(' ')}</text>
      <circle cx="78" cy="22" r="9" fill="#fbbf24" />
    </svg>
  )
}

export function Portfolio() {
  const { name, comps } = useProgress()
  const [pub, setPub] = useState(true)
  const [showBuild, setShowBuild] = useState(true)
  const [showInterview, setShowInterview] = useState(false)
  const [copied, setCopied] = useState(false)
  const loopsDone = comps.loops.state === 'demonstrated' || comps.loops.state === 'verified'

  return (
    <div>
      <PageHeader eyebrow="Portfolio" title={`${name}'s skills portfolio`}>
        Proof of what you can do, not just what you watched. You decide what's public.
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card>
            <h2 className="flex items-center gap-2 text-xl font-bold"><Award size={20} className="text-amber" aria-hidden /> Credentials</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              <li className="flex items-center gap-4 rounded-2xl border border-line p-4">
                <BadgeArt title="Python Basics" size={72} />
                <div>
                  <p className="font-bold">Python Basics</p>
                  <p className="text-sm text-muted">Issued 29 Nov 2026 · Open Badges 3.0</p>
                  <Link to="/verify/hl-basics-2c91" className="mt-1 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    <ShieldCheck size={14} aria-hidden /> Verify
                  </Link>
                </div>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-dashed border-line p-4">
                <BadgeArt title="Python Loops" earned={false} size={72} />
                <div>
                  <p className="font-bold">Python Loops</p>
                  <p className="text-sm text-muted">{loopsDone ? 'Demonstrated · needs transfer task + 7-day check' : 'In progress'}</p>
                  <Link to="/verify/hl-loops-7f3a" className="mt-1 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    Preview credential
                  </Link>
                </div>
              </li>
            </ul>
          </Card>

          <Card>
            <h2 className="flex items-center gap-2 text-xl font-bold"><FileCode2 size={20} className="text-primary" aria-hidden /> Projects & evidence</h2>
            <ul className="mt-4 space-y-4">
              <li className="rounded-2xl border border-line p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-bold">Sales total with refunds skipped</p>
                  <Pill tone={loopsDone ? 'success' : 'neutral'}>{loopsDone ? '4/4 tests' : 'Not started'}</Pill>
                </div>
                <p className="mt-1 text-muted">Python script for a Mirpur shop that totals daily sales and ignores refunds.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <AuthorshipLabel kind="learner" />
                  <AuthorshipLabel kind="learner-edited-ai" />
                </div>
              </li>
              <li className="rounded-2xl border border-line p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-bold">Peer code review: Tanvir's file renamer</p>
                  <Pill tone="teal"><Users size={14} aria-hidden /> Rated helpful</Pill>
                </div>
                <p className="mt-1 text-muted">Reviewed with the Loops rubric: spotted an off-by-one error in range().</p>
                <div className="mt-3"><AuthorshipLabel kind="learner" /></div>
              </li>
              <li className="rounded-2xl border border-dashed border-amber/50 p-4">
                <p className="font-bold">Capstone: Invoice tidy-up bot</p>
                <p className="mt-1 text-muted">Employer brief from a Dhaka retailer. Unlocks after Files & CSV.</p>
              </li>
            </ul>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card>
            <h2 className="flex items-center gap-2 text-xl font-bold">{pub ? <Globe size={20} aria-hidden /> : <Lock size={20} aria-hidden />} Visibility</h2>
            <div className="mt-2 divide-y divide-line">
              <PrefSwitch id="pv-pub" label="Public portfolio page" hint="Employers can view with your link" checked={pub} onChange={setPub} />
              <PrefSwitch id="pv-b" label="Show build projects" checked={showBuild} onChange={setShowBuild} />
              <PrefSwitch id="pv-i" label="Show mock-interview results" hint="Off by default. Never shared without consent" checked={showInterview} onChange={setShowInterview} />
            </div>
            {pub && (
              <div className="mt-4 rounded-xl bg-surface-2 p-3">
                <p className="truncate font-mono text-sm">hyperlearn.app/p/nadia-r</p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-2"
                  onClick={() => {
                    navigator.clipboard?.writeText('https://hyperlearn.app/p/nadia-r')
                    setCopied(true)
                  }}
                >
                  <Copy size={16} aria-hidden /> {copied ? 'Copied ✓' : 'Copy link'}
                </Button>
              </div>
            )}
          </Card>
          <Card>
            <h2 className="text-xl font-bold">For employers</h2>
            <p className="mt-2 text-muted">Every badge follows the W3C Verifiable Credentials model. Anyone can check the issuer, date, criteria and evidence in under a minute, without contacting HyperLearn.</p>
            <Link to="/verify/hl-basics-2c91" className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">
              Try verifying a badge <ExternalLink size={14} aria-hidden />
            </Link>
          </Card>
        </aside>
      </div>
    </div>
  )
}
