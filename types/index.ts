export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  link?: string
  github?: string
}

export interface Experience {
  id: string
  company: string
  position: string
  duration: string
  description: string
}
