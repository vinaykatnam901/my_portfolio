'use client'

import { motion } from 'framer-motion'
import { siteConfig } from '@/config/site'
import ScrollReveal from '@/components/animations/ScrollReveal'
import TextReveal from '@/components/animations/TextReveal'
import MagneticButton from '@/components/animations/MagneticButton'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import TiltCard from '@/components/animations/TiltCard'

const contactMethods = [
  {
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\D/g, '')}`,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'View profile',
    href: siteConfig.links.linkedin,
    external: true,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'View repositories',
    href: siteConfig.links.github,
    external: true,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <main className="contact-page">
      {/* ─── PAGE HEADER ─── */}
      <section className="page-header">
        <div className="page-header-bg" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label">Get in touch</span>
          </motion.div>
          <TextReveal
            text="Hiring for integration work that needs precision, speed, and less operational drag."
            as="h1"
            className="page-title"
            delay={0.2}
            staggerDelay={0.02}
          />
        </div>
      </section>

      {/* ─── CONTACT CONTENT ─── */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Left: Contact methods */}
            <div className="contact-main">
              <ScrollReveal>
                <h2 className="contact-heading">
                  Let&apos;s talk<span className="text-gold">.</span>
                </h2>
                <p className="contact-subheading">
                  Open to senior EDI, integration engineering, and platform roles
                  where measurable reliability matters.
                </p>
              </ScrollReveal>

              <StaggerContainer className="contact-methods" staggerDelay={0.1}>
                {contactMethods.map((method) => (
                  <StaggerItem key={method.label}>
                    <MagneticButton className="magnetic-btn-wrapper" strength={0.15}>
                      <a
                        href={method.href}
                        className="contact-method-card glass-card"
                        {...(method.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        <div className="contact-method-icon">{method.icon}</div>
                        <div className="contact-method-info">
                          <span className="contact-method-label">{method.label}</span>
                          <span className="contact-method-value">{method.value}</span>
                        </div>
                        <svg className="contact-method-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </MagneticButton>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Right: Sidebar */}
            <div className="contact-sidebar">
              <ScrollReveal direction="right" delay={0.2}>
                <TiltCard className="sidebar-card glass-card" tiltAmount={5}>
                  <div className="sidebar-card-inner">
                    <div className="sidebar-card-icon">🎯</div>
                    <h3>Best used for</h3>
                    <ul>
                      <li>
                        <span className="sidebar-bullet" />
                        HIPAA X12 integration delivery
                      </li>
                      <li>
                        <span className="sidebar-bullet" />
                        Automated validation frameworks
                      </li>
                      <li>
                        <span className="sidebar-bullet" />
                        Trading partner acceleration
                      </li>
                      <li>
                        <span className="sidebar-bullet" />
                        Production-grade monitoring
                      </li>
                    </ul>
                  </div>
                </TiltCard>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.35}>
                <TiltCard className="sidebar-card glass-card" tiltAmount={5}>
                  <div className="sidebar-card-inner">
                    <div className="sidebar-card-icon">🔧</div>
                    <h3>Core stack</h3>
                    <ul>
                      <li>
                        <span className="sidebar-bullet" />
                        Cleo Integration Cloud
                      </li>
                      <li>
                        <span className="sidebar-bullet" />
                        IBM Sterling B2B Integrator
                      </li>
                      <li>
                        <span className="sidebar-bullet" />
                        AWS Lambda
                      </li>
                      <li>
                        <span className="sidebar-bullet" />
                        SQL and Python
                      </li>
                      <li>
                        <span className="sidebar-bullet" />
                        AS2, SFTP, PGP
                      </li>
                      <li>
                        <span className="sidebar-bullet" />
                        FHIR, HL7, APIs
                      </li>
                    </ul>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
