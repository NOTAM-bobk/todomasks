import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Pin, Square, CheckSquare } from 'lucide-react'

const EXAMPLE_NOTES = [
  { id: 1, title: 'Gift ideas', body: 'Notebook, ceramic mug, that hiking book she mentioned.', tint: 'var(--color-secondary-container)', ink: 'var(--color-on-secondary-container)', pinned: true },
  { id: 2, title: 'Recipe — weeknight pasta', body: 'Garlic, chili flakes, lemon zest, pecorino. 20 min tops.', tint: 'var(--color-tertiary-container)', ink: 'var(--color-on-tertiary-container)', pinned: false },
  { id: 3, title: 'Book recs from Sam', body: 'Piranesi, The Warmth of Other Suns, Klara and the Sun.', tint: 'var(--color-primary-container)', ink: 'var(--color-on-primary-container)', pinned: false },
]

const EXAMPLE_LISTS = [
  { id: 1, title: 'Grocery run', items: [
    { text: 'Oat milk', done: true },
    { text: 'Eggs', done: true },
    { text: 'Spinach', done: false },
    { text: 'Coffee beans', done: false },
  ]},
  { id: 2, title: 'Trip packing', items: [
    { text: 'Passport', done: true },
    { text: 'Charger', done: false },
    { text: 'Hiking boots', done: false },
  ]},
]

export default function Notes() {
  const [tab, setTab] = useState('notes')

  return (
    <div className="page">
      <div className="page-header">
        <span className="eyebrow">Capture</span>
        <h1 className="page-title">Notes &amp; lists</h1>
        <p className="page-subtitle">Jot it down now, organize it later.</p>
      </div>

      <div className="segmented">
        <button
          className={`segmented__option ${tab === 'notes' ? 'segmented__option--active' : ''}`}
          onClick={() => setTab('notes')}
        >
          Notes
        </button>
        <button
          className={`segmented__option ${tab === 'lists' ? 'segmented__option--active' : ''}`}
          onClick={() => setTab('lists')}
        >
          Lists
        </button>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'notes' ? (
          <motion.div
            key="notes"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="notes-grid"
          >
            {EXAMPLE_NOTES.map((n) => (
              <div key={n.id} className="note-card" style={{ background: n.tint, color: n.ink }}>
                {n.pinned && <Pin size={14} className="note-card__pin" />}
                <h3 className="note-card__title">{n.title}</h3>
                <p className="note-card__body">{n.body}</p>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="lists"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="focus-list"
          >
            {EXAMPLE_LISTS.map((list) => (
              <div key={list.id} className="m-card list-card">
                <h3 className="list-card__title">{list.title}</h3>
                <div className="list-card__items">
                  {list.items.map((it, i) => (
                    <div key={i} className="list-card__item">
                      {it.done ? (
                        <CheckSquare size={16} color="var(--color-tertiary)" />
                      ) : (
                        <Square size={16} color="var(--color-outline)" />
                      )}
                      <span className={it.done ? 'list-card__item--done' : ''}>{it.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="fab"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        aria-label={tab === 'notes' ? 'New note' : 'New list'}
      >
        <Plus size={26} strokeWidth={2.4} />
      </motion.button>
    </div>
  )
}
