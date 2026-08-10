import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Check, Trash2 } from 'lucide-react'

const INITIAL_TASKS = [
  { id: 1, title: 'Send proposal to client', priority: 'High', done: false },
  { id: 2, title: 'Pick up prescription', priority: 'Medium', done: false },
  { id: 3, title: 'Team sync — sprint review', priority: 'High', done: false },
  { id: 4, title: 'Water the plants', priority: 'Low', done: true },
  { id: 5, title: 'Book dentist appointment', priority: 'Medium', done: true },
]

const PRIORITY_STYLE = {
  High: { background: 'var(--color-error-container)', color: 'var(--color-on-error-container)' },
  Medium: { background: 'var(--color-secondary-container)', color: 'var(--color-on-secondary-container)' },
  Low: { background: 'var(--color-tertiary-container)', color: 'var(--color-on-tertiary-container)' },
}

const FILTERS = ['All', 'Active', 'Done']

export default function Tasks() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [filter, setFilter] = useState('All')
  const [draft, setDraft] = useState('')

  const visible = useMemo(() => {
    if (filter === 'Active') return tasks.filter((t) => !t.done)
    if (filter === 'Done') return tasks.filter((t) => t.done)
    return tasks
  }, [tasks, filter])

  const addTask = () => {
    const title = draft.trim()
    if (!title) return
    setTasks((t) => [{ id: Date.now(), title, priority: 'Medium', done: false }, ...t])
    setDraft('')
  }

  const toggleTask = (id) =>
    setTasks((t) => t.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))

  const removeTask = (id) => setTasks((t) => t.filter((task) => task.id !== id))

  const remaining = tasks.filter((t) => !t.done).length

  return (
    <div className="page">
      <div className="page-header">
        <span className="eyebrow">Tasks</span>
        <h1 className="page-title">To-do list</h1>
        <p className="page-subtitle">{remaining} task{remaining === 1 ? '' : 's'} left to go.</p>
      </div>

      <div className="task-add-row">
        <input
          type="text"
          placeholder="Add a task…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <motion.button whileTap={{ scale: 0.9 }} className="icon-btn icon-btn--accent" onClick={addTask} aria-label="Add task">
          <Plus size={20} />
        </motion.button>
      </div>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`chip ${filter === f ? 'chip--selected' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="task-list">
        <AnimatePresence initial={false}>
          {visible.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 40, transition: { duration: 0.15 } }}
              className="m-card task-item"
            >
              <motion.button
                className={`task-check ${task.done ? 'task-check--done' : ''}`}
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleTask(task.id)}
                aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
              >
                {task.done && <Check size={14} strokeWidth={3} />}
              </motion.button>

              <span className={`task-item__title ${task.done ? 'task-item__title--done' : ''}`}>
                {task.title}
              </span>

              <span className="priority-chip" style={PRIORITY_STYLE[task.priority]}>
                {task.priority}
              </span>

              <button className="task-delete" onClick={() => removeTask(task.id)} aria-label="Delete task">
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {visible.length === 0 && (
          <p className="empty-state">Nothing here yet — add a task above to get started.</p>
        )}
      </div>
    </div>
  )
}
