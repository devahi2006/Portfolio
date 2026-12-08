import { Check, ExternalLink, Github } from 'lucide-react'
import ProjectPreview from './ProjectPreview'

export default function ProjectCard({ project, featured = false }) {
  const { title, subtitle, summary, highlights, tags, github, live, status } = project

  return (
    <article
      className={`group overflow-hidden rounded-3xl border bg-surface transition-colors duration-200 ${
        featured ? 'border-accent/40 lg:grid lg:grid-cols-2' : 'flex flex-col border-line hover:border-accent/50'
      }`}
    >
      <div className={`overflow-hidden border-b border-line ${featured ? 'lg:border-b-0 lg:border-r' : ''}`}>
        <div
          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
            featured ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[22rem]' : 'aspect-[16/10]'
          }`}
        >
          <ProjectPreview project={project} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        {status && (
          <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-signal/10 px-3 py-1 text-xs font-semibold text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            {status}
          </span>
        )}
        <h3 className="font-display text-2xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-1 text-sm font-medium text-muted">{subtitle}</p>
        <p className="mt-4 leading-relaxed text-muted">{summary}</p>

        {highlights.length > 0 && (
          <ul className="mt-5 space-y-2">
            {highlights.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm">
                <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
          {tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>

        {(github || live) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-7">
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2.5">
                <ExternalLink size={16} aria-hidden="true" />
                Live demo
                <span className="sr-only">of {title} (opens in a new tab)</span>
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !py-2.5">
                <Github size={16} aria-hidden="true" />
                Code
                <span className="sr-only">for {title} on GitHub (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
