import { useEffect } from 'react'
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Dumbbell, LineChart, Sunrise, Utensils } from 'lucide-react'
import Today from './screens/Today.tsx'
import Diet from './screens/Diet.tsx'
import Train from './screens/Train.tsx'
import Session from './screens/Session.tsx'
import ExerciseDetail from './screens/ExerciseDetail.tsx'
import Progress from './screens/Progress.tsx'

const TABS = [
  { to: '/', label: 'Today', Icon: Sunrise },
  { to: '/diet', label: 'Diet', Icon: Utensils },
  { to: '/train', label: 'Train', Icon: Dumbbell },
  { to: '/progress', label: 'Progress', Icon: LineChart },
]

function TabBar() {
  const { pathname } = useLocation()
  // Detail screens get the full height — the tab bar would only crowd them.
  if (pathname.startsWith('/exercise/') || pathname.startsWith('/train/')) return null

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink/92 backdrop-blur-xl">
      <div className="safe-bottom mx-auto flex max-w-lg items-stretch justify-around px-2 pt-2">
        {TABS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              [
                'flex flex-1 flex-col items-center gap-1.5 rounded-xl py-2 transition-colors duration-200',
                isActive ? 'text-gold' : 'text-faint',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={19} strokeWidth={isActive ? 2 : 1.6} />
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em]">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

function ScrollReset() {
  const { pathname } = useLocation()
  // Routes render fresh content; without this a detail page opens mid-scroll.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <div className="mx-auto min-h-dvh max-w-lg">
        <ScrollReset />
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/diet" element={<Diet />} />
          <Route path="/train" element={<Train />} />
          <Route path="/train/:dayId" element={<Session />} />
          <Route path="/exercise/:id" element={<ExerciseDetail />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="*" element={<Today />} />
        </Routes>
        <TabBar />
      </div>
    </HashRouter>
  )
}
