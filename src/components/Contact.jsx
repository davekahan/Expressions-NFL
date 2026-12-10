import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import SectionHeading from './SectionHeading'

const contacts = [
  { name: 'Prashil', number: '+91 90817 68337', tel: '+919081768337' },
  { name: 'Kina', number: '+91 99134 11114', tel: '+919913411114' },
]

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionHeading eyebrow="Need assistance?" title="Contact the Organisers" subtitle="For registrations and coordinator permissions, reach out directly." />
        <div className="contact-grid">
          {contacts.map(({ name, number, tel }, index) => (
            <motion.a className="contact-card" href={`tel:${tel}`} key={name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: index * 0.1 }}>
              <span className="contact-avatar">{name[0]}</span>
              <div><span>Expressions Coordinator</span><strong>{name}</strong><small>{number}</small></div>
              <span className="contact-phone"><Phone size={18} /></span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
