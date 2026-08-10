import { useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Bell, Volume2, LogOut, ChevronRight, User } from 'lucide-react'

function Switch({ on, onToggle }) {
  return (
    <button
      className={`switch ${on ? 'switch--on' : ''}`}
      onClick={onToggle}
      role="switch"
      aria-checked={on}
    >
      <motion.span
        className="switch__thumb"
        animate={{ x: on ? 18 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
      />
    </button>
  )
}

export default function Settings({ theme, setTheme }) {
  const [notifications, setNotifications] = useState(true)
  const [sound, setSound] = useState(false)

  const isDark = theme === 'dark'

  return (
    <div className="page">
      <div className="page-header">
        <span className="eyebrow">Options</span>
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Tune Bloom to fit how you work.</p>
      </div>

      <div className="m-card profile-card">
        <div className="profile-card__avatar">
          <User size={26} />
        </div>
        <div className="profile-card__info">
          <p className="profile-card__name">Jordan Avery</p>
          <span className="profile-card__meta">jordan@example.com</span>
        </div>
        <ChevronRight size={18} color="var(--color-on-surface-variant)" />
      </div>

      <div className="section-heading" style={{ marginTop: 24 }}>
        <h2>Preferences</h2>
      </div>

      <div className="settings-list">
        <div className="m-card settings-row">
          <div className="settings-row__icon" style={{ background: 'var(--color-primary-container)', color: 'var(--color-on-primary-container)' }}>
            <Moon size={18} />
          </div>
          <div className="settings-row__text">
            <p>Dark mode</p>
            <span>Easier on the eyes at night</span>
          </div>
          <Switch on={isDark} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
        </div>

        <div className="m-card settings-row">
          <div className="settings-row__icon" style={{ background: 'var(--color-secondary-container)', color: 'var(--color-on-secondary-container)' }}>
            <Bell size={18} />
          </div>
          <div className="settings-row__text">
            <p>Notifications</p>
            <span>Reminders for tasks &amp; events</span>
          </div>
          <Switch on={notifications} onToggle={() => setNotifications((n) => !n)} />
        </div>

        <div className="m-card settings-row">
          <div className="settings-row__icon" style={{ background: 'var(--color-tertiary-container)', color: 'var(--color-on-tertiary-container)' }}>
            <Volume2 size={18} />
          </div>
          <div className="settings-row__text">
            <p>Sound effects</p>
            <span>Play a sound on task complete</span>
          </div>
          <Switch on={sound} onToggle={() => setSound((s) => !s)} />
        </div>
      </div>

      <button className="btn btn--tonal settings-signout">
        <LogOut size={17} /> Sign out
      </button>

      <p className="version-text">Bloom · version 0.1.0</p>
    </div>
  )
}
