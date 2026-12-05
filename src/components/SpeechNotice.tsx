import { MicOff } from 'lucide-react'

/** Explains why voice input isn't working, so the mic never fails silently. */
export function SpeechNotice({ stt, showUnsupported = false }: { stt: { supported: boolean; error: string | null; unsupportedReason: string }; showUnsupported?: boolean }) {
  const msg = stt.error ?? (showUnsupported && !stt.supported ? stt.unsupportedReason : null)
  if (!msg) return null
  return (
    <p role="alert" className="mt-3 flex items-start gap-2 rounded-xl bg-amber-soft p-3 text-sm text-amber">
      <MicOff size={16} className="mt-0.5 shrink-0" aria-hidden /> <span>{msg}</span>
    </p>
  )
}
