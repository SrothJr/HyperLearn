import { createBrowserRouter, RouterProvider, Navigate } from 'react-router'
import { AppShell, FocusShell } from './components/AppShell'
import { Landing } from './pages/Landing'
import { Onboarding } from './pages/Onboarding'
import { Home } from './pages/Home'
import { Pathway } from './pages/Pathway'
import { Session } from './pages/Session'
import { Review } from './pages/Review'
import { Progress } from './pages/Progress'
import { Portfolio } from './pages/Portfolio'
import { Verify } from './pages/Verify'
import { Mentor } from './pages/Mentor'
import { DataPage } from './pages/DataPage'
import { Interview } from './pages/Interview'
import { useProgress } from './store/progress'
import { lazy, Suspense, type ReactNode } from 'react'

const Build = lazy(() => import('./pages/Build').then((m) => ({ default: m.Build })))

/** Learners who skip onboarding are sent to it first; mentor & verify pages are open. */
function NeedsOnboarding({ children }: { children: ReactNode }) {
  const onboarded = useProgress((s) => s.onboarded)
  return onboarded ? children : <Navigate to="/start" replace />
}

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  {
    element: <FocusShell />,
    children: [
      { path: '/start', element: <Onboarding /> },
      { path: '/session', element: <NeedsOnboarding><Session /></NeedsOnboarding> },
    ],
  },
  {
    element: <AppShell />,
    children: [
      { path: '/home', element: <NeedsOnboarding><Home /></NeedsOnboarding> },
      { path: '/path', element: <NeedsOnboarding><Pathway /></NeedsOnboarding> },
      { path: '/build', element: <NeedsOnboarding><Suspense fallback={<p role="status" className="text-muted">Loading the code editor…</p>}><Build /></Suspense></NeedsOnboarding> },
      { path: '/review', element: <NeedsOnboarding><Review /></NeedsOnboarding> },
      { path: '/progress', element: <NeedsOnboarding><Progress /></NeedsOnboarding> },
      { path: '/portfolio', element: <NeedsOnboarding><Portfolio /></NeedsOnboarding> },
      { path: '/interview', element: <NeedsOnboarding><Interview /></NeedsOnboarding> },
      { path: '/mentor', element: <Mentor /> },
      { path: '/data', element: <DataPage /> },
      { path: '/verify/:id', element: <Verify /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

export function App() {
  return <RouterProvider router={router} />
}
