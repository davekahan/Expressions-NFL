import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, CalendarDays, MapPin } from 'lucide-react'

const EVENT_DATE = new Date('2026-12-15T09:00:00+05:30')

function Countdown() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const time = useMemo(() => {
    const distance = Math.max(0, EVENT_DATE.getTime() - now)
    return {
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance / 3600000) % 24),
      minutes: Math.floor((distance / 60000) % 60),
      seconds: Math.floor((distance / 1000) % 60),
    }
  }, [now])

  return (
    <div className="countdown" aria-label="Countdown to NFL 2026">
      {Object.entries(time).map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

export default function Hero() {
  const scrollToRegistrations = () => document.getElementById('registrations')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero-section">
      <div className="hero-atmosphere" aria-hidden="true">
        <span className="particle particle-1" /><span className="particle particle-2" /><span className="particle particle-3" />
        <span className="lightning lightning-1" /><span className="lightning lightning-2" />
      </div>

      <div className="hero-grid container">
        <motion.div className="hero-copy" initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <div className="eyebrow"><span />Expressions – The Fun Club presents</div>
          <p className="hero-kicker">Nirma Fun League</p>
          <h1><span>NFL</span> 2026</h1>
          <h2>THE END IS NEAR</h2>
          <div className="hero-meta">
            <span><CalendarDays size={18} />15–18 December 2026</span>
            <span><MapPin size={18} />Nirma University</span>
          </div>
          <button className="gold-button hero-button" type="button" onClick={scrollToRegistrations}>Register Now <ArrowDown size={18} /></button>
          <Countdown />
        </motion.div>

        <motion.div className="poster-shell" initial={{ opacity: 0, y: 25, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }}>
          <div className="poster-frame">
            <img src="/images/nfl-poster.jpeg" alt="Approved NFL 2026 – Nirma Fun League event poster" fetchPriority="high" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
