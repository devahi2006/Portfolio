import { Code2, Database, LayoutDashboard, Server, Wrench } from 'lucide-react'
import { skillGroups } from '../data/skills'
import Section from './Section'

const icons = {
  frontend: LayoutDashboard,
  backend: Server,
  database: Database,
  programming: Code2,
  tools: Wrench,
}

export default function Skills() {
  return (
    <Section
      id="skills"
      layout="stack"
      title="Technical skills"
      description="The technologies I use in my projects, grouped by what they do."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.icon]
          return (
            <article
              key={group.id}
              className={`rounded-3xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-accent/50 sm:p-7 ${
                group.wide ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{group.title}</h3>
                  <p className="text-sm text-muted">{group.note}</p>
                </div>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-full border border-line bg-sunken px-3.5 py-1.5 text-sm font-medium">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
