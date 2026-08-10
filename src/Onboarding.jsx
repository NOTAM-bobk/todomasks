import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ListChecks, CalendarDays, NotebookText, Sparkles, ArrowRight } from 'lucide-react'

const SLIDES = [
  {
    icon: Sparkles,
    tint: 'var(--color-primary-container)',
    ink: 'var(--color-on-primary-container)',
    eyebrow: 'Welcome',
    title: 'Everything you juggle, one calm place',
    body: 'Bloom brings your tasks, calendar, and notes together so nothing important slips through the cracks.',
  },
  {
    icon: ListChecks,
    tint: 'var(--color-secondary-container)',
    ink: 'var(--color-on-secondary-container)',
    eyebrow: 'Stay on top of it',
    title: 'Tasks that adapt to your day',
    body: 'Quick-add anything on your mind, set a priority, and watch your list reorder itself around what matters now.',
  },
  {
    icon: CalendarDays,
    tint: 'var(--color-tertiary-container)',
    ink: 'var(--color-on-tertiary-container)',
    eyebrow: 'Never double-book',
    title: 'A calendar that talks to your tasks',
    body: 'See deadlines and events side by side, so planning your week takes minutes, not a headache.',
  },
  {
    icon: NotebookText,
    tint: 'var(--color-primary-container)',
    ink: 'var(--color-on-primary-container)',
    eyebrow: "You're set",
    title: 'Capture ideas before they vanish',
    body: 'Notes and lists live right next to your tasks — jot it down now, organize it later.',
  },
]

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)
  const isLast = step === SLIDES.length - 1
  const slide = SLIDES[step]
  const Icon = slide.icon

  return (
    <div className="onboarding">
      <button
        className="onboarding__skip"
        onClick={onComplete}
        aria-label="Skip onboarding"
      >
        Skip
      </button>

      <div className="onboarding__stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className="onboarding__slide"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <motion.div
              className="onboarding__art"
              style={{ background: slide.tint, color: slide.ink }}
              initial={{ scale: 0.7, rotate: -8, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.05 }}
            >
              <Icon size={52} strokeWidth={1.8} />
            </motion.div>

            <span className="eyebrow">{slide.eyebrow}</span>
            <h1 className="onboarding__title">{slide.title}</h1>
            <p className="onboarding__body">{slide.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="onboarding__footer">
        <div className="onboarding__dots">
          {SLIDES.map((_, i) => (
            <motion.span
              key={i}
              className="onboarding__dot"
              animate={{
                width: i === step ? 22 : 8,
                background: i === step ? 'var(--color-primary)' : 'var(--color-outline-variant)',
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          ))}
        </div>

        <motion.button
          className="btn btn--filled onboarding__cta"
          whileTap={{ scale: 0.95 }}
          onClick={() => (isLast ? onComplete() : setStep((s) => s + 1))}
        >
          {isLast ? 'Get started' : 'Next'}
          <ArrowRight size={18} />
        </motion.button>
      </div>
    </div>
  )
}
