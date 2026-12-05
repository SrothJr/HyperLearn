import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { CheckCircle2, CircleDashed, CircleDot, Lock, ShieldCheck, Bot, User, PenLine, Sparkles } from 'lucide-react'
import { cn } from '../lib/cn'
import type { Authorship, CompState } from '../store/progress'

type Variant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors [&_svg]:shrink-0 disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap'
const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover shadow-card',
  secondary: 'bg-surface text-ink border-2 border-line hover:border-primary hover:text-primary',
  ghost: 'text-ink hover:bg-surface-2',
  soft: 'bg-primary-soft text-primary hover:brightness-95',
  danger: 'bg-danger-soft text-danger hover:brightness-95',
}
const sizes: Record<Size, string> = {
  sm: 'min-h-10 px-3 text-sm',
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-14 px-7 text-lg',
}

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }
>(function Button({ variant = 'primary', size = 'md', className, ...rest }, ref) {
  return <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...rest} />
})

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: LinkProps & { variant?: Variant; size?: Size }) {
  return <Link className={cn(base, variants[variant], sizes[size], className)} {...rest} />
}

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6', className)} {...rest} />
}

export function Pill({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: 'neutral' | 'primary' | 'teal' | 'amber' | 'success' | 'danger'
  className?: string
}) {
  const tones = {
    neutral: 'bg-surface-2 text-muted',
    primary: 'bg-primary-soft text-primary',
    teal: 'bg-teal-soft text-teal',
    amber: 'bg-amber-soft text-amber',
    success: 'bg-success-soft text-success',
    danger: 'bg-danger-soft text-danger',
  }
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold', tones[tone], className)}>
      {children}
    </span>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn('skeleton', className)} />
}

export function Loading({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-3 text-muted">
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
      </span>
      {label}
    </div>
  )
}

export function Ring({ value, size = 64, stroke = 8, label }: { value: number; size?: number; stroke?: number; label: string }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(1, value))
  return (
    <svg width={size} height={size} role="img" aria-label={label} className="shrink-0 -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-2)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--teal)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - v)}
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
    </svg>
  )
}

export function Bar({ value, label, tone = 'primary' }: { value: number; label: string; tone?: 'primary' | 'teal' | 'amber' }) {
  const color = { primary: 'bg-primary', teal: 'bg-teal', amber: 'bg-amber' }[tone]
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)} className="h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
      <div className={cn('h-full rounded-full transition-all duration-700', color)} style={{ width: `${Math.round(value * 100)}%` }} />
    </div>
  )
}

const stateMeta: Record<CompState, { label: string; tone: 'neutral' | 'primary' | 'teal' | 'amber' | 'success'; Icon: typeof Lock }> = {
  locked: { label: 'Not started', tone: 'neutral', Icon: Lock },
  ready: { label: 'Ready to start', tone: 'primary', Icon: CircleDot },
  attempted: { label: 'Attempted', tone: 'amber', Icon: CircleDashed },
  demonstrated: { label: 'Demonstrated', tone: 'teal', Icon: CheckCircle2 },
  verified: { label: 'Verified', tone: 'success', Icon: ShieldCheck },
}

export function StateBadge({ state }: { state: CompState }) {
  const m = stateMeta[state]
  return (
    <Pill tone={m.tone}>
      <m.Icon size={16} aria-hidden /> {m.label}
    </Pill>
  )
}
export const stateLabel = (s: CompState) => stateMeta[s].label

const authorMeta: Record<Authorship, { label: string; Icon: typeof User; tone: 'neutral' | 'primary' | 'teal' | 'amber' | 'success' }> = {
  learner: { label: 'Learner-authored', Icon: User, tone: 'teal' },
  'ai-suggestion': { label: 'AI suggestion', Icon: Sparkles, tone: 'amber' },
  'ai-generated': { label: 'AI-generated', Icon: Bot, tone: 'amber' },
  'learner-edited-ai': { label: 'Learner-edited AI output', Icon: PenLine, tone: 'primary' },
  verified: { label: 'Independently verified', Icon: ShieldCheck, tone: 'success' },
}

/** Authorship labels (PRD §8.3). */
export function AuthorshipLabel({ kind }: { kind: Authorship }) {
  const m = authorMeta[kind]
  return (
    <Pill tone={m.tone}>
      <m.Icon size={16} aria-hidden /> {m.label}
    </Pill>
  )
}

export function Code({ children, className }: { children: string; className?: string }) {
  return (
    <pre className={cn('overflow-x-auto rounded-xl border border-line bg-surface-2 p-4 font-mono text-[0.95rem] leading-relaxed', className)}>
      <code>{children}</code>
    </pre>
  )
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-8">
      {eyebrow && <p className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">{eyebrow}</p>}
      <h1 tabIndex={-1} data-page-title className="text-3xl font-bold sm:text-4xl">
        {title}
      </h1>
      {children && <div className="mt-3 max-w-2xl text-lg text-muted">{children}</div>}
    </header>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-display text-xl font-bold', className)}>
      <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4f46e5" />
            <stop offset="1" stopColor="#0d9488" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#lg)" />
        <path d="M20 22v20M44 22v20M20 32h24" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <circle cx="48" cy="16" r="5" fill="#fbbf24" />
      </svg>
      HyperLearn
    </span>
  )
}
