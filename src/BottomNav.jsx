import { motion, AnimatePresence } from 'framer-motion'
import { Home as HomeIcon, ListChecks, CalendarDays, NotebookText, SlidersHorizontal } from 'lucide-react'

export const NAV_ITEMS = [
  { key: 'home', label: 'Home', icon: HomeIcon },
  { key: 'tasks', label: 'Tasks', icon: ListChecks },
  { key: 'calendar', label: 'Calendar', icon: CalendarDays },
  { key: 'notes', label: 'Notes', icon: NotebookText },
  { key: 'settings', label: 'Options', icon: SlidersHorizontal },
]

// Expressive, morphing pill nav — inactive items sit as circular icon
// buttons, the active item expands into a labelled pill. The active
// background is a single shared element (layoutId) that glides between
// items, matching the Material 3 Expressive "magic move" motion spec.
export default function BottomNav({ active, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      <div className="bottom-nav__track">
        {NAV_ITEMS.map((item) => {
          const isActive = item.key === active
          const Icon = item.icon
          return (
            <motion.button
              key={item.key}
              layout
              onClick={() => onChange(item.key)}
              className={`nav-item ${isActive ? 'nav-item--active' : ''}`}
              transition={{ type: 'spring', stiffness: 500, damping: 32 }}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill-bg"
                  className="nav-item__bg"
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                />
              )}
              <motion.span
                className="nav-item__icon"
                animate={{ scale: isActive ? 1.05 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <Icon size={22} strokeWidth={2.3} />
              </motion.span>
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                    animate={{ opacity: 1, width: 'auto', marginLeft: 8 }}
                    exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                    transition={{ duration: 0.18 }}
                    className="nav-item__label"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}
