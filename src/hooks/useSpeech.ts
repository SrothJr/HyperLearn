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
  onerror: ((e: unknown) => void) | null
}

/** Speech-to-text (FR-9). Falls back gracefully when the browser lacks support. */
export function useSTT(onText: (t: string) => void) {
  const [listening, setListening] = useState(false)
  const ref = useRef<SR | null>(null)
  const w = typeof window !== 'undefined' ? (window as unknown as Record<string, unknown>) : {}
  const Ctor = (w.SpeechRecognition || w.webkitSpeechRecognition) as (new () => SR) | undefined
  const supported = !!Ctor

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
      r.onerror = () => setListening(false)
      ref.current = r
      r.start()
      setListening(true)
    },
    [Ctor, onText],
  )
  const stop = useCallback(() => {
    ref.current?.stop()
    setListening(false)
  }, [])
  return { start, stop, listening, supported }
}
