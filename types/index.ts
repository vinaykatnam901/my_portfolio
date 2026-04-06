export interface Project {
  id: string
  title: string
  description: string
  challenge?: string
  solution?: string
  impact?: string[]
  technologies: string[]
  category: 'automation' | 'problem-solving' | 'efficiency' | 'analytics'
  link?: string
  github?: string
}

export interface Experience {
  id: string
  company: string
  position: string
  duration: string
  summary: string
  highlights: string[]
  environment: string
}

export interface Skill {
  category: string
  items: string[]
}

export interface CoreCapability {
  title: string
  description: string
  icon?: string
}
