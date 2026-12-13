import { motion } from 'framer-motion'
import { Building2, ShieldCheck, UserRound } from 'lucide-react'
import SectionHeading from './SectionHeading'

const cncRules = [
  'Each team must consist of exactly 6 members.',
  'The team must include at least 2 seniors.',
  'Every CNC team must have at least 1 junior in the team.',
  'The team must include at least 1 female participant.',
  'If a CNC does not have enough players, it may include ONE or at max TWO NCNC player only with prior permission from the Expressions Coordinator.',
  'Every player must represent Any One CNC only.',
  'Players are strictly not allowed to represent multiple CNCs.',
  'All participant details must be accurate and complete.',
  'By registering, the team agrees to follow all rules and regulations laid down by the organisers.',
]

const generalRules = [
  'Each team must consist of exactly 6 members.',
  'The team must include at least 1 female participant.',
  'All participant details must be accurate and complete.',
  'By registering, the team agrees to follow all rules and regulations laid down by the organisers.',
]

function RulePanel({ icon: Icon, eyebrow, title, rules, delay }) {
  return (
    <motion.article
      className="rule-panel"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay }}
    >
      <header className="rule-panel-header">
        <div className="rule-panel-icon"><Icon size={26} /></div>
        <div><span>{eyebrow}</span><h3>{title}</h3></div>
      </header>
      <ol className="rule-list">
        {rules.map((rule) => <li key={rule}><span>{rule}</span></li>)}
      </ol>
    </motion.article>
  )
}

export default function Rules() {
  return (
    <section id="rules" className="section rules-section">
      <div className="container">
        <SectionHeading eyebrow="Code of the arena" title="Rules & Regulations" subtitle="Eligibility and participation rules for both battle categories." />
        <div className="integrity-badge rules-integrity"><ShieldCheck size={26} /><div><strong>Fair play is mandatory</strong><span>All disputes follow organiser decisions.</span></div></div>
        <div className="rule-panels">
          <RulePanel icon={Building2} eyebrow="Clubs & Committees" title="CNC Teams – Rules" rules={cncRules} delay={0} />
          <RulePanel icon={UserRound} eyebrow="No Clubs & Committees" title="General Participants – Rules" rules={generalRules} delay={0.1} />
        </div>
        <p className="rules-reference"><strong>For detailed rules and regulations, refer to the mail and WhatsApp group.</strong></p>
      </div>
    </section>
  )
}
