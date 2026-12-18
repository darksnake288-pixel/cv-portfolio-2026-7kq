'use client'

import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  GitBranch,
  Layers3,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react'

const portraitUrl =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_fb9aac87864dea61-uL6WGW2u5mVaP536MofbGd80eL9Ees.jpeg'

const links = [
  { number: '01', label: 'Home', href: '#home' },
  { number: '02', label: 'About', href: '#about' },
  { number: '03', label: 'Projects', href: '#projects' },
  { number: '04', label: 'Tech stack', href: '#stack' },
  { number: '05', label: 'Contact', href: '#contact' },
]

const skills = [
  { category: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS', 'Responsive UI', 'Component systems'], icon: Code2 },
  { category: 'Languages', items: ['JavaScript', 'TypeScript'], icon: Layers3 },
  { category: 'Design', items: ['UI / UX Design', 'Interaction design'], icon: Sparkles },
  { category: 'AI-assisted', items: ['ChatGPT', 'Claude', 'Gemini', 'GitHub Copilot', 'Cursor'], icon: Cpu },
]

type Profile = {
  name: string
  role: string
  intro: string
  github: string
  email: string
  phone: string
  graduation: string
  institute: string
}

type Project = {
  title: string
  category: string
  summary: string
  stack: string[]
  accent: string
}

export function PortfolioSite({ profile, projects }: { profile: Profile; projects: Project[] }) {
  const reduceMotion = useReducedMotion()
  const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.55 } }

  return (
    <main id="home" className="site-shell">
      <div className="cyber-grid" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Youssef Adel, home">
          <span className="brand-mark"><Code2 aria-hidden="true" /></span>
          <span><strong>&lt;YA.DEV /&gt;</strong><small>{profile.name}</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <a href={link.href} key={link.number}><small>{link.number} //</small>{link.label}</a>)}
        </nav>
        <div className="nav-actions">
          <span className="availability"><i />REMOTE // AVAILABLE FOR WORK</span>
          <a className="cv-button" href="/youssef-adel-cv.pdf" download="Youssef-Adel-CV.pdf"><ArrowDownToLine size={15} /> Download CV</a>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => <a href={link.href} key={link.number}><small>{link.number} //</small>{link.label}</a>)}
        </nav>
      </header>

      <section className="hero section-wrap" aria-labelledby="hero-title">
        <motion.div className="hero-copy" {...reveal}>
          <span className="eyebrow">[ NEXT-GEN FRONTEND ENGINEER ]</span>
          <h1 id="hero-title">YOUSSEF<br />ADEL</h1>
          <h2>{profile.role}</h2>
          <p className="intro">{profile.intro}</p>
          <div className="stat-row" aria-label="Quick facts">
            <div className="stat"><strong>3<span>+</span></strong><small>Key Projects</small></div>
            <div className="stat"><strong>2025</strong><small>Business Management</small></div>
            <div className="stat"><strong>Next.js</strong><small>TypeScript Expert</small></div>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">EXPLORE PROJECTS <ArrowRight size={16} /></a>
            <a className="button button-quiet" href={`mailto:${profile.email}`}>GET IN TOUCH</a>
          </div>
          <div className="tech-pills" aria-label="Core technologies">
            {['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Cursor / AI'].map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </motion.div>

        <motion.div className="portrait-stage" {...(reduceMotion ? {} : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.75, delay: 0.12 } })}>
          <div className="portrait-frame">
            <div className="scan-rings" aria-hidden="true"><span /><span /><span /></div>
            <div className="frame-label">REAL SKILLS <b>■■■■□□</b></div>
            <img src={portraitUrl} alt="Portrait of Youssef Adel in a dark blazer" />
            <div className="frame-corner corner-tl" /><div className="frame-corner corner-tr" /><div className="frame-corner corner-bl" /><div className="frame-corner corner-br" />
            <div className="portrait-coordinate">EG / 30.0444° N<br />ACTIVE PROFILE</div>
          </div>
          <div className="float-tag status-tag"><i /> <span><small>STATUS:</small><b>ACTIVE</b></span></div>
          <div className="float-tag stack-tag"><Layers3 size={15} /><span><small>FE STACK:</small><b>NEXT.JS + TAILWIND</b></span></div>
          <a className="float-tag github-tag" href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={15} /><span><small>GITHUB</small><b>@darksnake288-pixel</b></span><ArrowUpRight size={12} /></a>
        </motion.div>
      </section>

      <section id="about" className="about-band section-wrap" aria-label="About Youssef">
        <span className="section-kicker">PROFILE // 01</span>
        <p>Curious by nature. Precise by design. I turn complex ideas into <strong>clear, high-performing digital experiences.</strong></p>
        <a href="#stack">More about my approach <ArrowRight size={15} /></a>
      </section>

      <section id="projects" className="projects-section section-wrap" aria-labelledby="projects-title">
        <motion.div className="section-heading" {...reveal}>
          <div><span className="section-kicker">SELECTED WORK / 2024—25</span><h2 id="projects-title">Featured <em>projects</em></h2></div>
          <span className="section-counter">03 PROJECTS <span>↘</span></span>
        </motion.div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article className={`project-card project-${index + 1}`} key={project.title} {...reveal}>
              <div className={`project-art art-${project.accent}`} aria-label={`${project.category} website preview`}>
                <div className="browser-bar"><span /><span /><span /><small>PREVIEW / 0{index + 1}</small></div>
                <div className="mock-screen">
                  {index === 0 ? <><span className="mock-brand">XtraClinic <i>●</i></span><div className="mock-clinic"><small>CARE THAT MOVES WITH YOU</small><strong>Healthcare,<br />made human.</strong><span>Our care. Your way.</span><b>BOOK A VISIT ↗</b></div><div className="mock-image mock-doctor" /></> : index === 1 ? <><span className="mock-brand">MATRIX <i>PROPERTY</i></span><div className="mock-house"><div /><div /><div /></div><div className="mock-house-copy"><small>FIND YOUR NEXT CHAPTER</small><strong>Space to<br />live better.</strong><b>EXPLORE HOMES ↗</b></div></> : <><span className="mock-brand">NORTHSTAR <i>STUDIO</i></span><div className="mock-agency"><small>INDEPENDENT CREATIVE STUDIO</small><strong>Ideas with<br /><em>momentum.</em></strong><div className="mock-thumbnails"><span /><span /><span /></div></div></>}
                </div>
              </div>
              <div className="project-details">
                <div className="project-heading"><span className="project-index">0{index + 1}</span><span className="project-type">{project.category}</span><a href={`mailto:${profile.email}?subject=${encodeURIComponent(`Project inquiry: ${project.title}`)}`} aria-label={`Ask about ${project.title}`}><ArrowUpRight size={18} /></a></div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="stack" className="stack-section section-wrap" aria-labelledby="stack-title">
        <motion.div className="section-heading" {...reveal}>
          <div><span className="section-kicker">TOOLS & CRAFT / 02</span><h2 id="stack-title">Built with <em>intention</em></h2></div>
          <span className="section-counter">SKILLS MATRIX <span>↘</span></span>
        </motion.div>
        <div className="skill-grid">
          {skills.map(({ category, items, icon: Icon }, index) => <motion.article className="skill-card" key={category} {...reveal}>
            <div className="skill-card-top"><span className="skill-icon"><Icon size={17} /></span><span>0{index + 1} / 04</span></div>
            <h3>{category}</h3><div className="skill-list">{items.map((item) => <span key={item}>{item}</span>)}</div>
          </motion.article>)}
        </div>
        <motion.div className="education-card" {...reveal}>
          <div className="education-mark">EDU<span>↗</span></div>
          <div><span className="section-kicker">EDUCATION / 2025</span><h3>{profile.graduation}</h3><p>{profile.institute}</p></div>
          <span className="education-year">2025</span>
        </motion.div>
      </section>

      <footer id="contact" className="footer section-wrap">
        <div className="footer-cta"><span className="section-kicker">HAVE A PROJECT IN MIND?</span><h2>Let&apos;s build something <em>remarkable.</em></h2><a className="button button-primary" href={`mailto:${profile.email}`}>START A CONVERSATION <ArrowUpRight size={16} /></a></div>
        <div className="contact-bar">
          <a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={17} /><span>GITHUB</span><b>darksnake288-pixel</b></a>
          <a href={`mailto:${profile.email}`}><Mail size={17} /><span>EMAIL</span><b>{profile.email}</b></a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={17} /><span>PHONE</span><b>{profile.phone}</b></a>
        </div>
        <div className="footer-bottom"><a className="brand-mini" href="#home">&lt;YA.DEV /&gt;</a><span>DESIGNED & BUILT BY YOUSSEF ADEL · 2025</span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  )
}
