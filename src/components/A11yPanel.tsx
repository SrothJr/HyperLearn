import { Dialog, Switch, ToggleGroup } from 'radix-ui'
import { Accessibility, Minus, Plus, RotateCcw, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { usePrefs, type FontChoice, type Theme } from '../store/prefs'
import { useT } from '../lib/i18n'
import { Button } from './ui'
import { cn } from '../lib/cn'

/** One toggle row, used in onboarding as well as in the panel. */
export function PrefSwitch({ id, label, hint, checked, onChange }: { id: string; label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <label htmlFor={id} className="cursor-pointer">
        <span className="block font-semibold">{label}</span>
        {hint && <span className="block text-sm text-muted">{hint}</span>}
      </label>
      <Switch.Root
        id={id}
        checked={checked}
        onCheckedChange={onChange}
        className="relative mt-1 h-7 w-12 shrink-0 rounded-full border-2 border-line bg-surface-2 transition-colors data-[state=checked]:border-primary data-[state=checked]:bg-primary"
      >
        <Switch.Thumb className="block h-5 w-5 translate-x-0.5 rounded-full bg-ink shadow transition-transform data-[state=checked]:translate-x-[1.35rem] data-[state=checked]:bg-on-primary" />
      </Switch.Root>
    </div>
  )
}

export function Segmented<T extends string>({ label, value, onChange, options, cols }: { label: string; value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode; style?: React.CSSProperties }[]; cols?: number }) {
  return (
    <fieldset className="py-3">
      <legend className="mb-2 font-semibold">{label}</legend>
      <ToggleGroup.Root
        type="single"
        value={value}
        onValueChange={(v) => v && onChange(v as T)}
        aria-label={label}
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${cols ?? Math.min(options.length, 4)}, minmax(0, 1fr))` }}
      >
        {options.map((o) => (
          <ToggleGroup.Item
            key={o.value}
            value={o.value}
            style={o.style}
            className="min-h-11 min-w-0 break-words rounded-xl border-2 border-line bg-surface px-2 py-1 text-sm font-semibold leading-tight data-[state=on]:border-primary data-[state=on]:bg-primary-soft data-[state=on]:text-primary"
          >
            {o.label}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
    </fieldset>
  )
}

function Stepper({ label, value, display, onDec, onInc }: { label: string; value: number; display: string; onDec: () => void; onInc: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <span className="font-semibold" id={`st-${label}`}>{label}</span>
      <div className="flex items-center gap-2" role="group" aria-labelledby={`st-${label}`}>
        <Button variant="secondary" size="sm" onClick={onDec} aria-label={`Decrease ${label}`} className="w-11 px-0">
          <Minus size={18} aria-hidden />
        </Button>
        <output aria-live="polite" className="w-16 text-center font-bold tabular-nums" data-value={value}>{display}</output>
        <Button variant="secondary" size="sm" onClick={onInc} aria-label={`Increase ${label}`} className="w-11 px-0">
          <Plus size={18} aria-hidden />
        </Button>
      </div>
    </div>
  )
}

export function DisplaySettings({ compact = false }: { compact?: boolean }) {
  const p = usePrefs()
  const clamp = (v: number, a: number, b: number) => Math.round(Math.max(a, Math.min(b, v)) * 100) / 100
  return (
    <div className="divide-y divide-line">
      <Segmented<'en' | 'bn'>
        label="Language / ভাষা"
        value={p.lang}
        onChange={(lang) => p.set({ lang })}
        options={[
          { value: 'en', label: 'English' },
          { value: 'bn', label: 'বাংলা' },
        ]}
      />
      <Stepper label="Text size" value={p.scale} display={`${Math.round(p.scale * 100)}%`} onDec={() => p.set({ scale: clamp(p.scale - 0.125, 0.875, 2) })} onInc={() => p.set({ scale: clamp(p.scale + 0.125, 0.875, 2) })} />
      <Stepper label="Line spacing" value={p.leading} display={`${p.leading.toFixed(1)}×`} onDec={() => p.set({ leading: clamp(p.leading - 0.2, 1.4, 2.4) })} onInc={() => p.set({ leading: clamp(p.leading + 0.2, 1.4, 2.4) })} />
      <Segmented<Theme>
        label="Colour theme"
        value={p.theme}
        onChange={(theme) => p.set({ theme })}
        options={[
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
          { value: 'contrast', label: 'High contrast' },
        ]}
      />
      <Segmented<FontChoice>
        label="Reading font"
        cols={2}
        value={p.font}
        onChange={(font) => p.set({ font })}
        options={[
          { value: 'atkinson', label: 'Hyperlegible', style: { fontFamily: 'Atkinson Hyperlegible' } },
          { value: 'lexend', label: 'Lexend', style: { fontFamily: 'Lexend' } },
          { value: 'dyslexic', label: 'OpenDyslexic', style: { fontFamily: 'OpenDyslexic', fontSize: '0.8rem' } },
          { value: 'system', label: 'System', style: { fontFamily: 'system-ui' } },
        ]}
      />
      {!compact && (
        <p className="py-2 text-sm text-muted">Fonts are offered for comfort. We make no claim that any font changes how well you learn.</p>
      )}
      <PrefSwitch id="pm" label="Reduce motion" hint="Turns off animations and transitions" checked={p.reducedMotion} onChange={(reducedMotion) => p.set({ reducedMotion })} />
      <PrefSwitch id="pd" label="Calmer screens" hint="Fewer decorations, flatter surfaces" checked={p.calmDensity} onChange={(calmDensity) => p.set({ calmDensity })} />
      <PrefSwitch id="pr" label="Read-aloud buttons" hint="Show a listen button on lessons" checked={p.readAloud} onChange={(readAloud) => p.set({ readAloud })} />
      <Stepper label="Read-aloud speed" value={p.ttsRate} display={`${p.ttsRate.toFixed(2)}×`} onDec={() => p.set({ ttsRate: clamp(p.ttsRate - 0.25, 0.5, 2) })} onInc={() => p.set({ ttsRate: clamp(p.ttsRate + 0.25, 0.5, 2) })} />
      <PrefSwitch id="pt" label="Show focus timer" hint="You can always hide it mid-session" checked={p.showTimer} onChange={(showTimer) => p.set({ showTimer })} />
      <Segmented<'off' | 'gentle' | 'normal'>
        label="Check-in nudges"
        value={p.nudges}
        onChange={(nudges) => p.set({ nudges })}
        options={[
          { value: 'off', label: 'Off' },
          { value: 'gentle', label: 'Gentle (max 1)' },
          { value: 'normal', label: 'Normal (max 3)' },
        ]}
      />
    </div>
  )
}

/** Accessibility + support panel. Reachable from every screen in one tap (FR-2). */
export function A11yPanel({ triggerClassName, compactTrigger = false }: { triggerClassName?: string; compactTrigger?: boolean }) {
  const t = useT()
  const reset = usePrefs((s) => s.reset)
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="secondary" size="sm" className={cn(triggerClassName)} aria-label={t('display')}>
          <Accessibility size={20} aria-hidden />
          {!compactTrigger && <span className="hidden sm:inline xl:hidden 2xl:inline">{t('display')}</span>}
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-line bg-surface shadow-2xl outline-none">
          <div className="flex items-center justify-between border-b border-line p-5">
            <div>
              <Dialog.Title className="text-xl font-bold">{t('display')}</Dialog.Title>
              <Dialog.Description className="text-sm text-muted">Changes apply instantly, even mid-lesson. All support is free.</Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="sm" aria-label="Close" className="w-11 px-0">
                <X aria-hidden />
              </Button>
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto px-5">
            <DisplaySettings />
          </div>
          <div className="border-t border-line p-5">
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcw size={16} aria-hidden /> Reset to defaults
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
