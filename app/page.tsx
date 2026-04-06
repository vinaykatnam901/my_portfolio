'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { careerPath } from '@/data/career'
import { projects } from '@/data/projects'
import ParticleField from '@/components/animations/ParticleField'
import TextReveal from '@/components/animations/TextReveal'
import ScrollReveal from '@/components/animations/ScrollReveal'
import CountUp from '@/components/animations/CountUp'
import FloatingElement from '@/components/animations/FloatingElement'
import MagneticButton from '@/components/animations/MagneticButton'
import TiltCard from '@/components/animations/TiltCard'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import CareerTimeline from '@/components/CareerTimeline'
import ConstellationViz from '@/components/ConstellationViz'

export default function Home() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <main className="home">
      {/* ─── HERO ─── */}
      <section className="hero">
        <ParticleField />
        <div className="hero-gradient-orb hero-gradient-orb-1" />
        <div className="hero-gradient-orb hero-gradient-orb-2" />
        <div className="hero-gradient-orb hero-gradient-orb-3" />

        <div className="container hero-content">
          <motion.div
            className="hero-label-wrapper"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="hero-label">
              <span className="hero-label-dot" />
              Senior EDI Developer & Integration Specialist
            </span>
          </motion.div>

          <TextReveal
            text="Quiet systems."
            as="h1"
            className="hero-title"
            delay={0.4}
          />
          <TextReveal
            text="Loud impact."
            as="h1"
            className="hero-title hero-title-accent"
            delay={0.8}
          />

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
          >
            Healthcare and B2B integrations engineered to catch defects early,
            move faster, and stay invisible when they should.
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.5 }}
          >
            <MagneticButton className="magnetic-btn-wrapper">
              <Link href="/contact" className="btn btn-primary btn-glow">
                <span>Start a conversation</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </MagneticButton>
            <MagneticButton className="magnetic-btn-wrapper">
              <Link href="#work" className="btn btn-secondary">
                See the work
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Floating signal cards */}
          <FloatingElement className="hero-signal hero-signal-1" duration={5} distance={10} delay={0}>
            <div className="signal-card">
              <span className="signal-icon">⚡</span>
              <div>
                <strong>837 Validation Layer</strong>
                <span>Caught before downstream</span>
              </div>
            </div>
          </FloatingElement>

          <FloatingElement className="hero-signal hero-signal-2" duration={6} distance={14} delay={1}>
            <div className="signal-card">
              <span className="signal-icon">🔍</span>
              <div>
                <strong>Silent Defects Surfaced</strong>
                <span>SQL reconciliation</span>
              </div>
            </div>
          </FloatingElement>

          <FloatingElement className="hero-signal hero-signal-3" duration={4.5} distance={8} delay={2}>
            <div className="signal-card">
              <span className="signal-icon">📊</span>
              <div>
                <strong>40% Less Triage</strong>
                <span>Automated checks</span>
              </div>
            </div>
          </FloatingElement>
        </div>

        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <motion.div
            className="scroll-line"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      {/* ─── IMPACT STATS ─── */}
      <section className="impact-band">
        <div className="container">
          <ScrollReveal>
            <div className="impact-grid">
              {[
                { value: 40, suffix: '%', label: 'less manual triage' },
                { value: 35, suffix: '%', label: 'higher throughput' },
                { value: 50, suffix: '%', label: 'faster onboarding' },
                { value: 20, suffix: '+', label: 'partners supported' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="impact-stat"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="impact-stat-value">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="impact-stat-label">{stat.label}</p>
                  <div className="impact-stat-bar">
                    <motion.div
                      className="impact-stat-bar-fill"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── FEATURED WORK ─── */}
      <section id="work" className="featured-work">
        <div className="container">
          <ScrollReveal>
            <div className="section-heading">
              <span className="section-label">Selected work</span>
              <TextReveal text="Built around outcomes, not filler." as="h2" className="section-title" />
            </div>
          </ScrollReveal>

          <StaggerContainer className="projects-grid" staggerDelay={0.15}>
            {featuredProjects.map((project) => (
              <StaggerItem key={project.id}>
                <TiltCard className="project-card" tiltAmount={6}>
                  <div className="project-card-inner">
                    <div className="project-card-header">
                      <span className="project-category">{project.category}</span>
                      <div className="project-card-number">
                        {String(featuredProjects.indexOf(project) + 1).padStart(2, '0')}
                      </div>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.impact && project.impact.length > 0 && (
                      <ul className="impact-list">
                        {project.impact.slice(0, 2).map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    )}
                    <div className="tech-tags">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <ScrollReveal delay={0.3}>
            <div className="section-cta">
              <MagneticButton className="magnetic-btn-wrapper">
                <Link href="/projects" className="btn btn-secondary">
                  View all case studies
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── CAREER TIMELINE ─── */}
      <section className="career-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-heading">
              <span className="section-label">Career path</span>
              <TextReveal text="Three roles. One clear pattern." as="h2" className="section-title" />
            </div>
          </ScrollReveal>
          <CareerTimeline careers={careerPath} />
        </div>
      </section>

      {/* ─── EXPERTISE / SKILLS ─── */}
      <section className="expertise-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-heading">
              <span className="section-label">Expertise</span>
              <TextReveal text="The stack behind the polish." as="h2" className="section-title" />
            </div>
          </ScrollReveal>
          <ConstellationViz />
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="cta-section">
        <div className="cta-bg-glow" />
        <div className="container">
          <ScrollReveal>
            <div className="cta-panel">
              <span className="section-label">Open to the right role</span>
              <TextReveal
                text="Bring me in when the integration has to work the first time."
                as="h2"
                className="cta-title"
              />
              <MagneticButton className="magnetic-btn-wrapper cta-btn-wrapper">
                <Link href="/contact" className="btn btn-primary btn-glow btn-lg">
                  Contact Vinay
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
