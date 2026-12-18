import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Menu, X } from 'lucide-react'
import { navigation, personal } from '../data/personal'
import { ResumeLink } from './Primitives'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 22); let current = 'home'; for (const [, id] of navigation) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 155) current = id } setActive(current) }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { document.body.classList.toggle('menu-open', open); return () => document.body.classList.remove('menu-open') }, [open])
  const close = () => setOpen(false)
  return <><header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}><a className="wordmark" href="#home" onClick={close} aria-label={`${personal.shortName}, home`}><span className="wordmark-mark">T<span>.</span></span><span className="wordmark-name">TARUN JHA</span></a><nav className="nav-links" aria-label="Main navigation">{navigation.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{label}</a>)}</nav><div className="nav-actions"><ResumeLink className="nav-resume">Resume <ArrowDown size={13} /></ResumeLink><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header><AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}><nav aria-label="Mobile navigation">{navigation.map(([label, id], i) => <motion.a key={id} href={`#${id}`} onClick={close} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .035 }}>{label}<span>0{i + 1}</span></motion.a>)}<ResumeLink className="button button-outline" download>Download resume</ResumeLink></nav></motion.div>}</AnimatePresence></>
}
