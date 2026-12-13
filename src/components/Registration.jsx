import { motion } from 'framer-motion'
import { ArrowUpRight, Building2, UserRound } from 'lucide-react'
import SectionHeading from './SectionHeading'

export const CNC_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScCKP32IpJp1OtEqtJxrRHbci5XSJsY-ctXFRaSj0RSyv-OlQ/viewform?usp=preview'
export const GENERAL_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSd1-Rs7xjzaokQGNWi0nxw3Dul9ZDwj6EANUedeZZkrs_auqQ/viewform?usp=preview'

export default function Registration() {
  const cards = [
    { title: 'CNC Registration', label: 'Clubs & Committees', description: 'For CNC teams representing Clubs and Committees. Every team must include at least 1 junior.', url: CNC_FORM_URL, icon: Building2 },
    { title: 'General Registration', label: 'Individual Entry', description: 'For participants registering outside Clubs and Committees.', url: GENERAL_FORM_URL, icon: UserRound },
  ]

  return (
    <section id="registrations" className="section registration-section">
      <div className="container">
        <SectionHeading eyebrow="Your entry begins here" title="Choose Your Battle" subtitle="Two paths. One battlefield. Where do you belong?" />
        <div className="registration-grid">
          {cards.map(({ title, label, description, url, icon: Icon }, index) => (
            <motion.article className="registration-card" key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.12 }}>
              <div className="registration-card-top">
                <div className="registration-icon"><Icon size={28} /></div>
                <span>0{index + 1}</span>
              </div>
              <p className="registration-label">{label}</p>
              <h3>{title}</h3>
              <p className="registration-description">{description}</p>
              <a className="gold-button card-button" href={url} target="_blank" rel="noreferrer">
                {index === 0 ? 'Register for CNC Round' : 'Register for General Round'} <ArrowUpRight size={18} />
              </a>
            </motion.article>
          ))}
        </div>
        <div className="registration-email-note">
          <strong>Important:</strong>
          <span>The registration form can only be opened using a Nirma University email ID.</span>
        </div>
      </div>
    </section>
  )
}
