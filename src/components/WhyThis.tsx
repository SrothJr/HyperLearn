import { Collapsible } from 'radix-ui'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { useT } from '../lib/i18n'

/** Explainability block (FR-12): reason, evidence used, expected benefit. */
export function WhyThis({ reason, evidence, benefit, defaultOpen = false }: { reason: string; evidence: string[]; benefit?: string; defaultOpen?: boolean }) {
  const t = useT()
  return (
    <Collapsible.Root defaultOpen={defaultOpen} className="rounded-2xl border border-line bg-surface-2">
      <Collapsible.Trigger className="group flex min-h-12 w-full items-center gap-2 rounded-2xl px-4 text-left font-semibold">
        <HelpCircle size={18} className="text-primary" aria-hidden />
        <span className="flex-1">{t('why')}</span>
        <ChevronDown size={18} className="transition-transform group-data-[state=open]:rotate-180" aria-hidden />
      </Collapsible.Trigger>
      <Collapsible.Content className="px-4 pb-4">
        <p>{reason}</p>
        <p className="mt-3 text-sm font-bold uppercase tracking-wide text-muted">Evidence used</p>
        <ul className="mt-1 space-y-1">
          {evidence.map((e) => (
            <li key={e} className="flex gap-2 text-muted">
              <span aria-hidden className="text-teal">●</span> {e}
            </li>
          ))}
        </ul>
        {benefit && (
          <>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-muted">Expected benefit</p>
            <p className="text-muted">{benefit}</p>
          </>
        )}
      </Collapsible.Content>
    </Collapsible.Root>
  )
}
