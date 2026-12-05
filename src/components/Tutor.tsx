import { useEffect, useRef, useState } from 'react'
import { Dialog } from 'radix-ui'
import { Bot, BookOpen, Flag, Mic, Send, X, ChevronUp } from 'lucide-react'
import { Button } from './ui'
import { streamText } from '../mock/api'
import { useSTT } from '../hooks/useSpeech'
import { SpeechNotice } from './SpeechNotice'
import { cn } from '../lib/cn'

interface Msg {
  from: 'tutor' | 'me'
  text: string
  level?: number
}

const LEVEL_NAMES = ['Your thinking', 'A nudge', 'The concept', 'A partial hint', 'A similar example', 'Full explanation']

/**
 * AI tutor with the 6-step help ladder (PRD §8.2).
 * Escalates one step at a time, records the level needed, never completes graded work.
 */
export function Tutor({
  open,
  onOpenChange,
  ladder,
  topic,
  onLevel,
  graded = false,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  ladder: string[]
  topic: string
  onLevel?: (level: number) => void
  graded?: boolean
}) {
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [level, setLevel] = useState(0)
  const [streaming, setStreaming] = useState<string | null>(null)
  const [input, setInput] = useState('')
  const [reported, setReported] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const stt = useSTT(setInput)
  const maxLevel = graded ? ladder.length - 1 : ladder.length

  // reset when the item changes
  useEffect(() => {
    setMsgs([])
    setLevel(0)
    setReported(false)
  }, [ladder])

  const say = async (text: string, lvl?: number) => {
    let last = ''
    for await (const chunk of streamText(text)) {
      last = chunk
      setStreaming(chunk)
      endRef.current?.scrollIntoView({ block: 'end' })
    }
    setStreaming(null)
    setMsgs((m) => [...m, { from: 'tutor', text: last, level: lvl }])
  }

  const climb = async () => {
    if (level >= maxLevel || streaming !== null) return
    const next = level + 1
    setLevel(next)
    onLevel?.(next)
    await say(ladder[next - 1], next)
  }

  // first rung on open
  useEffect(() => {
    if (open && msgs.length === 0 && level === 0 && streaming === null) climb()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || streaming !== null) return
    const text = input.trim()
    setInput('')
    stt.stop()
    setMsgs((m) => [...m, { from: 'me', text }])
    const reply =
      level < 2
        ? `Good, thanks for explaining your thinking. ${ladder[Math.min(level, ladder.length - 1)]}`
        : `That's a reasonable line of thought. I'm not fully certain what you mean by "${text.slice(0, 40)}${text.length > 40 ? '…' : ''}". Could you say which line of the code you're looking at?`
    if (level < 2) {
      setLevel(level + 1)
      onLevel?.(level + 1)
    }
    await say(reply)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange} modal={false}>
      <Dialog.Portal>
        <Dialog.Content
          onInteractOutside={(e) => e.preventDefault()}
          className="fixed inset-x-0 bottom-0 z-50 flex max-h-[80dvh] flex-col rounded-t-3xl border border-line bg-surface shadow-2xl outline-none sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-20 sm:max-h-none sm:w-[26rem] sm:rounded-3xl"
        >
          <div className="flex items-center gap-3 border-b border-line p-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <Bot size={22} aria-hidden />
            </span>
            <div className="flex-1">
              <Dialog.Title className="font-bold">Tutor</Dialog.Title>
              <Dialog.Description className="text-sm text-muted">Helps you think, one step at a time</Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="sm" className="w-11 px-0" aria-label="Close tutor">
                <X aria-hidden />
              </Button>
            </Dialog.Close>
          </div>

          {/* help ladder meter */}
          <div className="border-b border-line px-4 py-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold">Help level {level} of {ladder.length}</span>
              <span className="text-muted">{LEVEL_NAMES[Math.max(0, level - 1)]}</span>
            </div>
            <div className="mt-2 flex gap-1" aria-hidden>
              {ladder.map((_, i) => (
                <span key={i} className={cn('h-1.5 flex-1 rounded-full', i < level ? 'bg-primary' : 'bg-line')} />
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite" aria-relevant="additions">
            {msgs.map((m, i) => (
              <div key={i} className={cn('max-w-[90%] rounded-2xl px-4 py-3', m.from === 'tutor' ? 'bg-surface-2' : 'ml-auto bg-primary text-on-primary')}>
                {m.level && <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">{LEVEL_NAMES[m.level - 1]}</p>}
                <p>{m.text}</p>
              </div>
            ))}
            {streaming !== null && (
              <div className="max-w-[90%] rounded-2xl bg-surface-2 px-4 py-3">
                {streaming ? <p className="caret">{streaming}</p> : <p className="text-muted">Thinking…</p>}
              </div>
            )}
            {graded && level >= maxLevel && (
              <p className="rounded-2xl border border-amber/40 bg-amber-soft p-3 text-sm text-amber">
                This is a graded task, so I won't give the full answer. Try the worked example in your lesson, or ask your mentor.
              </p>
            )}
            <div ref={endRef} />
          </div>

          <div className="border-t border-line p-4">
            <p className="mb-3 flex items-center gap-2 text-xs text-muted">
              <BookOpen size={14} aria-hidden /> Grounded in: HyperLearn Python Path · Lesson 3 “{topic}” (reviewed source)
            </p>
            <div className="mb-3 flex gap-2">
              <Button variant="soft" size="sm" className="flex-1" onClick={climb} disabled={level >= maxLevel || streaming !== null}>
                <ChevronUp size={16} aria-hidden /> I need more help
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setReported(true)}
                disabled={reported}
                aria-label="Report a problem with the tutor's answer"
              >
                <Flag size={16} aria-hidden /> {reported ? 'Reported' : 'Report'}
              </Button>
            </div>
            <form onSubmit={send} className="flex gap-2">
              <label htmlFor="tutor-in" className="sr-only">Reply to tutor</label>
              <input
                id="tutor-in"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tell me what you think…"
                className="min-h-12 flex-1 rounded-xl border-2 border-line bg-surface px-3"
              />
              {stt.supported && (
                <Button
                  type="button"
                  variant={stt.listening ? 'danger' : 'secondary'}
                  className="w-12 px-0"
                  aria-label={stt.listening ? 'Stop listening' : 'Speak your reply'}
                  aria-pressed={stt.listening}
                  onClick={() => (stt.listening ? stt.stop() : stt.start())}
                >
                  <Mic size={18} aria-hidden />
                </Button>
              )}
              <Button type="submit" className="w-12 px-0" aria-label="Send" disabled={!input.trim()}>
                <Send size={18} aria-hidden />
              </Button>
            </form>
            <SpeechNotice stt={stt} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
