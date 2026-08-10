import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react'

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

// Example events, keyed by day-of-month for the currently displayed month.
const EXAMPLE_EVENTS = {
  today: [
    { title: 'Team sync — sprint review', time: '2:30 PM', tint: 'var(--color-primary)' },
  ],
}

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1)
  const startOffset = firstDay.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  return cells
}

export default function Calendar() {
  const today = new Date()
  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selected, setSelected] = useState(today.getDate())

  const cells = useMemo(() => buildMonthGrid(cursor.getFullYear(), cursor.getMonth()), [cursor])
  const monthLabel = cursor.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const isCurrentMonth =
    cursor.getMonth() === today.getMonth() && cursor.getFullYear() === today.getFullYear()

  // A couple of illustrative "has events" days relative to today, for demo purposes.
  const markedDays = isCurrentMonth
    ? new Set([today.getDate(), Math.min(today.getDate() + 3, 28), Math.max(today.getDate() - 5, 1)])
    : new Set()

  const changeMonth = (delta) =>
    setCursor((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1))

  const selectedIsToday = isCurrentMonth && selected === today.getDate()

  return (
    <div className="page">
      <div className="page-header">
        <span className="eyebrow">Calendar</span>
        <h1 className="page-title">{monthLabel}</h1>
        <p className="page-subtitle">Tap a date to see what's on.</p>
      </div>

      <div className="m-card calendar-card">
        <div className="calendar-nav">
          <button className="icon-btn" onClick={() => changeMonth(-1)} aria-label="Previous month">
            <ChevronLeft size={18} />
          </button>
          <span className="calendar-nav__label">{monthLabel}</span>
          <button className="icon-btn" onClick={() => changeMonth(1)} aria-label="Next month">
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="calendar-weekdays">
          {WEEKDAYS.map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>

        <div className="calendar-grid">
          {cells.map((day, i) => {
            if (!day) return <div key={i} />
            const isToday = isCurrentMonth && day === today.getDate()
            const isSelected = day === selected
            const hasEvent = markedDays.has(day)
            return (
              <button
                key={i}
                className={`calendar-cell ${isSelected ? 'calendar-cell--selected' : ''} ${isToday && !isSelected ? 'calendar-cell--today' : ''}`}
                onClick={() => setSelected(day)}
              >
                {day}
                {hasEvent && <span className="calendar-cell__dot" />}
              </button>
            )
          })}
        </div>
      </div>

      <div className="section-heading" style={{ marginTop: 28 }}>
        <h2>{selectedIsToday ? "Today" : `${monthLabel.split(' ')[0]} ${selected}`}</h2>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
          className="focus-list"
        >
          {selectedIsToday && EXAMPLE_EVENTS.today.length > 0 ? (
            EXAMPLE_EVENTS.today.map((ev) => (
              <div key={ev.title} className="m-card event-item">
                <div className="event-item__time">
                  <Clock size={14} /> {ev.time}
                </div>
                <p className="event-item__title">{ev.title}</p>
              </div>
            ))
          ) : (
            <p className="empty-state">No events scheduled for this day.</p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
