import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.technologies && (
        <div>
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      )}
      {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">View</a>}
      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
    </article>
  )
}
