import { motion } from 'framer-motion'
import { CalendarRange, MapPinned, Trophy, Users } from 'lucide-react'
import SectionHeading from './SectionHeading'

const highlights = [
  { icon: CalendarRange, value: '15–18 Dec', label: 'Four battle days' },
  { icon: Trophy, value: '₹21,000', label: 'Prize pool' },
  { icon: Users, value: '6 players', label: 'One team' },
  { icon: MapPinned, value: '2 venues', label: 'Across campus' },
]

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading eyebrow="Beyond the table" title="About NFL 2026" subtitle="The NFL Spectacle where strategy, chemistry and courage decide who claims the title." />
        <div className="about-layout">
          <motion.div className="about-story" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.35 }}>
            <p className="about-lead">Four days. One league. <span>Every move matters.</span></p>
            <p>Nirma Fun League 2026 brings together the university's strongest teams for a high-energy tournament organised by Expressions – The Fun Club.</p>
            <p>From the first kickoff to the final decisive goal, NFL celebrates teamwork, sporting spirit and the electrifying atmosphere of campus competition.</p>
          </motion.div>

          <motion.div className="highlight-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            {highlights.map(({ icon: Icon, value, label }) => (
              <motion.article className="highlight-card" key={label} variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
                <Icon size={24} />
                <strong>{value}</strong>
                <span>{label}</span>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
