import { motion } from 'framer-motion'
import { CalendarDays, Handshake, MapPin, Trophy } from 'lucide-react'
import SectionHeading from './SectionHeading'

const details = [
  { icon: CalendarDays, label: 'Dates', value: '15th–18th December 2026' },
  { icon: Trophy, label: 'Prize Pool', value: '₹21,000' },
  { icon: MapPin, label: 'Venue', value: 'Day 1: Kho Kho Ground\nDay 2 onwards: H1 Parking Area' },
  { icon: Handshake, label: 'Sponsors', value: 'Sponsors' },
]

export default function EventDetails() {
  return (
    <section id="event-details" className="section event-section">
      <div className="container">
        <SectionHeading eyebrow="Mission briefing" title="Event Details" subtitle="Everything you need to enter the arena prepared." />
        <div className="details-grid">
          {details.map(({ icon: Icon, label, value }, index) => (
            <motion.article className={`detail-card ${label === 'Sponsors' ? 'detail-card--sponsors' : ''}`} key={label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.08 }}>
              <div className="detail-icon"><Icon size={25} /></div>
              <div><span>{label}</span>{label === 'Sponsors' ? (
                <div className="sponsor-logo-grid">
                  <div className="sponsor-logo-item">
                    <img src="/images/latumi-logo.png" alt="Latumi logo" loading="lazy" />
                    <small>Co-powered by</small>
                  </div>
                  <div className="sponsor-logo-item">
                    <img src="/images/big-bites-logo.png" alt="Big Bites logo" loading="lazy" />
                    <small>Gifting Sponsor</small>
                  </div>
                </div>
              ) : <strong>{value.split('\n').map((line) => <span key={line}>{line}</span>)}</strong>}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
