import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Section from './Section'

export default function Projects() {
  const [featured, ...rest] = projects

  return (
    <Section
      id="projects"
      layout="stack"
      title="Featured projects"
      description="From a live React application to a Python computer-vision system."
    >
      <div className="space-y-6">
        <ProjectCard project={featured} featured />
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Section>
  )
}
