import { motion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { socialLinks } from '../data/personal'

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail, phone: Phone }
export function SocialLinks({ className = '' }) {
  return <div className={`social-links ${className}`}>{socialLinks.map(({ label, href, icon, external }) => { const Icon = iconMap[icon]; return <a key={label} href={href} aria-label={label} title={label} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><Icon size={16} strokeWidth={1.7} /></a> })}</div>
}

export function Reveal({ children, className = '', delay = 0, ...props }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }} {...props}>{children}</motion.div>
}

export function SectionHeading({ index, eyebrow, title, description, side = null }) {
  return <div className="section-heading"><div><div className="eyebrow"><span>{index}</span><i />{eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>{side}</div>
}

export function ResumeLink({ children = 'Download resume', className = 'button button-outline', download = false }) {
  const url = '/assets/resume.pdf'
  return <a href={url} className={className} onClick={event => { event.preventDefault(); window.dispatchEvent(new CustomEvent('resume-request', { detail: { download } })) }}>{children}{download ? <ArrowDown size={15} /> : <ArrowUpRight size={15} />}</a>
}

export function ArrowLink({ href, children, external = false, className = '' }) { return <a className={`arrow-link ${className}`} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}<ArrowDownRight size={16} /></a> }
