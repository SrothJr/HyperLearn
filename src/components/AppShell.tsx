import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, Link } from 'react-router'
import { Dialog } from 'radix-ui'
import { Menu, X, Home, Map, RotateCcw, Hammer, BarChart3, Award, Users, Shield, MessagesSquare } from 'lucide-react'
import { A11yPanel } from './A11yPanel'
import { Logo, Button } from './ui'
import { useT, type Key } from '../lib/i18n'
import { usePrefs } from '../store/prefs'
import { useProgress } from '../store/progress'
import { cn } from '../lib/cn'
import { DemoDirector } from './DemoDirector'

const NAV: { to: string; k: Key; Icon: typeof Home }[] = [
  { to: '/home', k: 'home', Icon: Home },
  { to: '/path', k: 'path', Icon: Map },
  { to: '/review', k: 'review', Icon: RotateCcw },
  { to: '/build', k: 'build', Icon: Hammer },
  { to: '/progress', k: 'progress', Icon: BarChart3 },
  { to: '/portfolio', k: 'portfolio', Icon: Award },
  { to: '/interview', k: 'interview', Icon: MessagesSquare },
]
const SECONDARY: { to: string; k: Key; Icon: typeof Home }[] = [
  { to: '/mentor', k: 'mentor', Icon: Users },
  { to: '/data', k: 'data', Icon: Shield },
]

/** Moves focus to the page title on navigation so screen readers announce the new page. */
export function useRouteFocus() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const id = requestAnimationFrame(() => {
      const h = document.querySelector<HTMLElement>('[data-page-title]')
      h?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(id)
  }, [pathname])
}

export function SkipLink() {
  const t = useT()
  return (
    <a href="#main" className="skip-link">
      {t('skip')}
    </a>
  )
}

function LangToggle() {
  const { lang, set } = usePrefs()
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => set({ lang: lang === 'en' ? 'bn' : 'en' })}
      aria-label={lang === 'en' ? 'বাংলায় দেখুন (Switch to Bangla)' : 'Switch to English'}
      className="font-bold"
    >
      {lang === 'en' ? 'বাং' : 'EN'}
    </Button>
  )
}

export function AppShell() {
  const t = useT()
  const name = useProgress((s) => s.name)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useRouteFocus()
  useEffect(() => setOpen(false), [pathname])

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    cn(
      'inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl px-3 text-[0.95rem] font-semibold transition-colors',
      isActive ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface-2 hover:text-ink',
    )

  return (
    <div className="min-h-dvh">
      <SkipLink />
      <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link to="/home" aria-label="HyperLearn home" className="rounded-lg">
            <Logo />
          </Link>
          <nav aria-label="Main" className="ml-2 hidden flex-1 items-center gap-0.5 xl:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={linkCls}>
                <n.Icon size={18} aria-hidden /> {t(n.k)}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden 2xl:block">
              <NavLink to="/mentor" className={linkCls}>
                <Users size={18} aria-hidden /> {t('mentor')}
              </NavLink>
            </span>
            <LangToggle />
            <A11yPanel />
            <Link
              to="/data"
              aria-label={`${name}: my account and data`}
              className="hidden h-10 w-10 items-center justify-center rounded-full bg-teal-soft font-bold text-teal sm:inline-flex"
            >
              {name[0]}
            </Link>
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <Button variant="secondary" size="sm" className="w-11 shrink-0 px-0" aria-label="Open menu">
                  <Menu aria-hidden />
                </Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
                <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] overflow-y-auto border-r border-line bg-surface p-5 outline-none">
                  <div className="mb-4 flex items-center justify-between">
                    <Dialog.Title asChild>
                      <span><Logo /></span>
                    </Dialog.Title>
                    <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
                    <Dialog.Close asChild>
                      <Button variant="ghost" size="sm" className="w-11 px-0" aria-label="Close menu">
                        <X aria-hidden />
                      </Button>
                    </Dialog.Close>
                  </div>
                  <nav aria-label="Mobile" className="flex flex-col gap-1">
                    {[...NAV, ...SECONDARY].map((n) => (
                      <NavLink key={n.to} to={n.to} className={linkCls}>
                        <n.Icon size={20} aria-hidden /> {t(n.k)}
                      </NavLink>
                    ))}
                  </nav>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 sm:pt-10">
        <Outlet />
      </main>
      <DemoDirector />
    </div>
  )
}

/** Bare shell for Focus sessions: no navigation, no side panels (PRD §4.3 Focus mode). */
export function FocusShell() {
  useRouteFocus()
  return (
    <div className="min-h-dvh bg-focusbg">
      <SkipLink />
      <Outlet />
      <DemoDirector />
    </div>
  )
}
