import { RadioGroup } from 'radix-ui'
import { CheckCircle2, XCircle } from 'lucide-react'
import { cn } from '../lib/cn'

/** Accessible multiple-choice options. Arrow keys move, Space selects. Number keys 1-4 also work. */
export function Choices({
  name,
  options,
  value,
  onChange,
  answer,
  revealed,
  mono,
}: {
  name: string
  options: string[]
  value: number | null
  onChange: (i: number) => void
  answer?: number
  revealed?: boolean
  mono?: boolean
}) {
  return (
    <RadioGroup.Root
      aria-label={name}
      value={value === null ? '' : String(value)}
      onValueChange={(v) => onChange(Number(v))}
      disabled={revealed}
      className="grid gap-3"
      onKeyDown={(e) => {
        const n = Number(e.key)
        if (!revealed && n >= 1 && n <= options.length) onChange(n - 1)
      }}
    >
      {options.map((o, i) => {
        const isRight = revealed && i === answer
        const isWrong = revealed && value === i && i !== answer
        return (
          <RadioGroup.Item
            key={i}
            value={String(i)}
            className={cn(
              'group flex min-h-14 w-full items-center gap-4 rounded-2xl border-2 bg-surface px-4 py-3 text-left text-lg transition-colors',
              'data-[state=checked]:border-primary data-[state=checked]:bg-primary-soft',
              !revealed && 'border-line hover:border-primary/60',
              isRight && '!border-success !bg-success-soft',
              isWrong && '!border-danger !bg-danger-soft',
              revealed && !isRight && !isWrong && 'border-line opacity-60',
            )}
          >
            <span
              aria-hidden
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-line text-sm font-bold group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-data-[state=checked]:text-on-primary"
            >
              {i + 1}
            </span>
            <span className={cn('flex-1', mono && 'font-mono')}>{o}</span>
            {isRight && <CheckCircle2 className="text-success" aria-label="Correct answer" />}
            {isWrong && <XCircle className="text-danger" aria-label="Your answer, incorrect" />}
          </RadioGroup.Item>
        )
      })}
    </RadioGroup.Root>
  )
}

const CONF = ['Guessing', 'Unsure', 'Fairly sure', 'Sure', 'Certain']

/** Confidence rating, used to build calibration (Zimmerman 2002). */
export function Confidence({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">How sure are you?</legend>
      <RadioGroup.Root
        value={value ? String(value) : ''}
        onValueChange={(v) => onChange(Number(v))}
        className="grid grid-cols-5 gap-2"
        aria-label="How sure are you?"
      >
        {CONF.map((c, i) => (
          <RadioGroup.Item
            key={c}
            value={String(i + 1)}
            className="min-h-12 rounded-xl border-2 border-line bg-surface px-1 text-sm font-semibold data-[state=checked]:border-teal data-[state=checked]:bg-teal-soft data-[state=checked]:text-teal"
          >
            {c}
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
    </fieldset>
  )
}

export const confidenceLabel = (v: number) => CONF[v - 1] ?? '—'
