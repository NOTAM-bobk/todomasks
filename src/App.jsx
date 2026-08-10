import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Onboarding from './Onboarding.jsx'
import Home from './Home.jsx'
import Tasks from './Tasks.jsx'
import Calendar from './Calendar.jsx'
import Notes from './Notes.jsx'
import Settings from './Settings.jsx'
import BottomNav from './BottomNav.jsx'

const PAGES = {
  home: Home,
  tasks: Tasks,
  calendar: Calendar,
  notes: Notes,
  settings: Settings,
}

export default function App() {
  const [onboarded, setOnboarded] = useState(
    () => localStorage.getItem('bloom_onboarded') === 'true'
  )
  const [activeTab, setActiveTab] = useState('home')
  const [theme, setTheme] = useState(
    () => localStorage.getItem('bloom_theme') || 'light'
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('bloom_theme', theme)
  }, [theme])

  const finishOnboarding = () => {
    localStorage.setItem('bloom_onboarded', 'true')
    setOnboarded(true)
  }

  if (!onboarded) {
    return <Onboarding onComplete={finishOnboarding} />
  }

  const ActivePage = PAGES[activeTab]

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <ActivePage theme={theme} setTheme={setTheme} />
        </motion.div>
      </AnimatePresence>

      <BottomNav active={activeTab} onChange={setActiveTab} />
    </div>
  )
}
