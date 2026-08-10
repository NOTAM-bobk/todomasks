import { motion } from 'framer-motion'
import { ListChecks, CalendarDays, NotebookText, Flame, Plus } from 'lucide-react'

const STATS = [
  { label: 'Due today', value: '3', icon: ListChecks, tint: 'var(--color-primary-container)', ink: 'var(--color-on-primary-container)' },
  { label: 'Next event', value: '2:30p', icon: CalendarDays, tint: 'var(--color-tertiary-container)', ink: 'var(--color-on-tertiary-container)' },
  { label: 'Pinned notes', value: '5', icon: NotebookText, tint: 'var(--color-secondary-container)', ink: 'var(--color-on-secondary-container)' },
]

const FOCUS = [
  { title: 'Send proposal to client', tag: 'Work', time: '11:00 AM' },
  { title: 'Pick up prescription', tag: 'Errand', time: '1:00 PM' },
  { title: 'Team sync — sprint review', tag: 'Work', time: '2:30 PM' },
]

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

export default function Home() {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="page">
      <div className="page-header">
        <span className="eyebrow">{greeting}</span>
        <h1 className="page-title">Here's your day</h1>
        <p className="page-subtitle">3 tasks, 1 event, and a few notes are waiting.</p>
      </div>

      <motion.div
        className="stat-row"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {STATS.map((s) => (
          <motion.div
            key={s.label}
            variants={item}
            className="stat-card"
            style={{ background: s.tint, color: s.ink }}
          >
            <s.icon size={20} strokeWidth={2.2} />
            <span className="stat-card__value">{s.value}</span>
            <span className="stat-card__label">{s.label}</span>
          </motion.div>
        ))}
      </motion.div>

      <div className="section-heading">
        <h2>Today's focus</h2>
        <span className="section-heading__meta">
          <Flame size={14} /> On track
        </span>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="focus-list">
        {FOCUS.map((f) => (
          <motion.div key={f.title} variants={item} className="m-card focus-item">
            <div className="focus-item__dot" />
            <div className="focus-item__body">
              <p className="focus-item__title">{f.title}</p>
              <span className="focus-item__meta">{f.tag} · {f.time}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        className="fab"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        aria-label="Quick add"
      >
        <Plus size={26} strokeWidth={2.4} />
      </motion.button>
    </div>
  )
}
