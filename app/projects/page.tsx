'use client'

import { motion } from 'framer-motion'
import { projects } from '@/data/projects'
import ScrollReveal from '@/components/animations/ScrollReveal'
import TextReveal from '@/components/animations/TextReveal'
import TiltCard from '@/components/animations/TiltCard'

const categoryColors: Record<string, string> = {
  automation: '#6ed8a0',
  'problem-solving': '#d8b26e',
  efficiency: '#6eb8d8',
  analytics: '#d86e9a',
}

export default function Projects() {
  return (
    <main className="projects-page">
      {/* ─── PAGE HEADER ─── */}
      <section className="page-header">
        <div className="page-header-bg" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label">Featured Work</span>
          </motion.div>
          <TextReveal
            text="A tighter look at systems improved through validation, automation, and clean operational design."
            as="h1"
            className="page-title"
            delay={0.2}
            staggerDelay={0.02}
          />
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section className="projects-detailed">
        <div className="container">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={0.1}>
              <article className="project-spotlight">
                <div className="project-spotlight-header">
                  <div className="project-spotlight-meta">
                    <span
                      className="project-category"
                      style={{
                        '--cat-color': categoryColors[project.category] || '#d8b26e',
                      } as React.CSSProperties}
                    >
                      {project.category}
                    </span>
                    <span className="project-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="project-spotlight-title">{project.title}</h2>
                </div>

                <div className="project-spotlight-body">
                  <div className="project-spotlight-overview">
                    <p className="project-spotlight-desc">{project.description}</p>
                    <div className="project-spotlight-tech">
                      <h4>Built with</h4>
                      <div className="tech-tags">
                        {project.technologies.map((tech) => (
                          <motion.span
                            key={tech}
                            className="tech-tag"
                            whileHover={{ scale: 1.05, y: -2 }}
                            transition={{ duration: 0.2 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="project-spotlight-details">
                    {project.challenge && (
                      <TiltCard className="detail-panel" tiltAmount={4}>
                        <div className="detail-panel-inner">
                          <div className="detail-panel-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="10"/>
                              <path d="M12 8v4M12 16h.01"/>
                            </svg>
                          </div>
                          <h3>Challenge</h3>
                          <p>{project.challenge}</p>
                        </div>
                      </TiltCard>
                    )}

                    {project.solution && (
                      <TiltCard className="detail-panel" tiltAmount={4}>
                        <div className="detail-panel-inner">
                          <div className="detail-panel-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                              <path d="M2 17l10 5 10-5"/>
                              <path d="M2 12l10 5 10-5"/>
                            </svg>
                          </div>
                          <h3>Approach</h3>
                          <p>{project.solution}</p>
                        </div>
                      </TiltCard>
                    )}

                    {project.impact && project.impact.length > 0 && (
                      <TiltCard className="detail-panel detail-panel-impact" tiltAmount={4}>
                        <div className="detail-panel-inner">
                          <div className="detail-panel-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                            </svg>
                          </div>
                          <h3>Impact</h3>
                          <ul className="impact-list">
                            {project.impact.map((item, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                              >
                                {item}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </TiltCard>
                    )}
                  </div>
                </div>

                {index < projects.length - 1 && <div className="project-divider" />}
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  )
}
