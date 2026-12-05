import { useCallback, useEffect, useRef, useState } from 'react'
import { usePrefs } from '../store/prefs'

/** Text-to-speech via the browser Web Speech API (FR-9). Highlights the active sentence. */
export function useTTS() {
  const rate = usePrefs((s) => s.ttsRate)
  const lang = usePrefs((s) => s.lang)
  const [speaking, setSpeaking] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const cancelled = useRef(false)

  const stop = useCallback(() => {
    cancelled.current = true
    if (supported) window.speechSynthesis.cancel()
    setSpeaking(false)
    setActiveIndex(-1)
  }, [supported])

  const speak = useCallback(
    (chunks: string[]) => {
      if (!supported) return
      window.speechSynthesis.cancel()
      cancelled.current = false
      setSpeaking(true)
      const voices = window.speechSynthesis.getVoices()
      const voice =
        (lang === 'bn' && voices.find((v) => v.lang.startsWith('bn'))) ||
        voices.find((v) => /en-(IN|GB|US)/.test(v.lang)) ||
        undefined
      chunks.forEach((text, i) => {
        const u = new SpeechSynthesisUtterance(text)
        u.rate = rate
        if (voice) u.voice = voice
        u.onstart = () => !cancelled.current && setActiveIndex(i)
        u.onend = () => {
          if (i === chunks.length - 1) {
            setSpeaking(false)
            setActiveIndex(-1)
          }
        }
        window.speechSynthesis.speak(u)
      })
    },
    [supported, rate, lang],
  )

  useEffect(() => () => { if (supported) window.speechSynthesis.cancel() }, [supported])
  return { speak, stop, speaking, activeIndex, supported }
}

// Minimal typing for the (still prefixed) Web Speech recognition API
type SR = {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error?: string }) => void) | null
}

const STT_ERRORS: Record<string, string> = {
  network: "Voice input needs the browser's online speech service, which this browser blocks (common in Brave). Try Chrome or Edge, or just type.",
  'not-allowed': 'Microphone access is blocked. Allow the mic for this site in your browser settings, or type instead.',
  'service-not-allowed': "This browser doesn't allow speech recognition here. Try Chrome or Edge, or type instead.",
  'audio-capture': 'No microphone was found. Plug one in, or type instead.',
  'no-speech': "Didn't catch anything. Check your mic and try again.",
  'language-not-supported': "That speech language isn't supported in this browser. Switch language, or type instead.",
}

/** Speech-to-text (FR-9). Falls back gracefully when the browser lacks support. */
export function useSTT(onText: (t: string) => void) {
  const [listening, setListening] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const ref = useRef<SR | null>(null)
  const w = typeof window !== 'undefined' ? (window as unknown as Record<string, unknown>) : {}
  const Ctor = (w.SpeechRecognition || w.webkitSpeechRecognition) as (new () => SR) | undefined
  // Brave exposes the API but blocks the speech service, so it fails instantly.
  const isBrave = typeof navigator !== 'undefined' && 'brave' in navigator
  const supported = !!Ctor && !isBrave
  const unsupportedReason = isBrave
    ? "Voice input isn't available in Brave (it blocks the speech service). Open this page in Chrome or Edge to speak, or type instead."
    : "Voice input isn't supported in this browser. Chrome or Edge support it; typing works the same."

  const start = useCallback(
    (lang = 'en-IN') => {
      if (!Ctor) return
      const r = new Ctor()
      r.lang = lang
      r.interimResults = true
      r.continuous = true
      r.onresult = (e) => {
        let text = ''
        for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript
        onText(text)
      }
      r.onend = () => setListening(false)
      r.onerror = (e) => {
        setListening(false)
        if (e?.error && e.error !== 'aborted') setError(STT_ERRORS[e.error] ?? `Voice input stopped (${e.error}). You can type instead.`)
      }
      ref.current = r
      setError(null)
      try {
        r.start()
        setListening(true)
      } catch {
        setError('Voice input could not start. Try again, or type instead.')
      }
    },
    [Ctor, onText],
  )
  const stop = useCallback(() => {
    ref.current?.stop()
    setListening(false)
  }, [])
  return { start, stop, listening, supported, error, unsupportedReason }
}
