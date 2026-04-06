'use client'

import { motion } from 'framer-motion'
import { careerPath } from '@/data/career'
import ScrollReveal from '@/components/animations/ScrollReveal'
import TextReveal from '@/components/animations/TextReveal'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import CareerTimeline from '@/components/CareerTimeline'
import ConstellationViz from '@/components/ConstellationViz'

const aboutCards = [
  {
    label: 'Focus',
    title: 'Validation before fallout',
    description: 'Pre-processing rules, event-driven checks, and transaction guardrails that stop bad files early.',
    icon: '🛡️',
  },
  {
    label: 'Method',
    title: 'Reconciliation over guesswork',
    description: 'SQL-led analysis to surface silent defects that pass acknowledgments but fail the business outcome.',
    icon: '🔬',
  },
  {
    label: 'Platforms',
    title: 'Cleo, Sterling, Gentran',
    description: 'Production-grade mappings, partner onboarding flows, secure transport, and monitoring across the stack.',
    icon: '⚙️',
  },
  {
    label: 'Best fit',
    title: 'Healthcare & high-stakes B2B',
    description: 'Roles where accuracy, throughput, and stability matter more than noise.',
    icon: '🏥',
  },
]

export default function About() {
  return (
    <main className="about-page">
      {/* ─── PAGE HEADER ─── */}
      <section className="page-header">
        <div className="page-header-bg" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label">About</span>
          </motion.div>
          <TextReveal
            text="EDI developer focused on reliability, speed, and the kind of defect detection most teams only notice after production starts drifting."
            as="h1"
            className="page-title"
            delay={0.2}
            staggerDelay={0.02}
          />
        </div>
      </section>

      {/* ─── INTRO ─── */}
      <section className="about-intro">
        <div className="container">
          <ScrollReveal>
            <div className="about-intro-panel glass-card">
              <div className="about-intro-accent" />
              <p>
                The work is simple to describe and difficult to do well: make high-volume integrations dependable,
                catch the failures that acknowledgments do not reveal, and remove manual work from the path.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── ABOUT CARDS ─── */}
      <section className="about-cards-section">
        <div className="container">
          <StaggerContainer className="about-grid" staggerDelay={0.12}>
            {aboutCards.map((card) => (
              <StaggerItem key={card.label}>
                <div className="about-card glass-card">
                  <div className="about-card-icon">{card.icon}</div>
                  <span className="about-card-label">{card.label}</span>
                  <h2>{card.title}</h2>
                  <p>{card.description}</p>
                  <div className="about-card-shine" />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ─── CAREER TIMELINE ─── */}
      <section className="career-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-heading">
              <span className="section-label">Experience</span>
              <TextReveal text="Career built in live production environments." as="h2" className="section-title" />
            </div>
          </ScrollReveal>
          <CareerTimeline careers={careerPath} />
        </div>
      </section>

      {/* ─── COMPETENCIES ─── */}
      <section className="expertise-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-heading">
              <span className="section-label">Core competencies</span>
              <TextReveal text="Depth where hiring managers actually look." as="h2" className="section-title" />
            </div>
          </ScrollReveal>
          <ConstellationViz />
        </div>
      </section>
    </main>
  )
}
