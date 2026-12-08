import { Award, Briefcase, Cloud, ExternalLink, Trophy } from 'lucide-react'
import { certifications, internships } from '../data/credentials'
import Section from './Section'

const icons = { award: Award, cloud: Cloud, trophy: Trophy, briefcase: Briefcase }

function CredentialList({ heading, items }) {
  return (
    <div>
      <h3 className="mb-4 font-display text-xl font-semibold">{heading}</h3>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {items.map((item) => {
          const Icon = icons[item.icon] ?? Award
          return (
            <li key={item.title} className="flex items-center gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted">{item.detail}</p>
              </div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${item.title} credential (opens in a new tab)`}
                  className="text-muted transition-colors hover:text-accent"
                >
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function Credentials() {
  return (
    <Section
      id="credentials"
      title="Certifications and achievements"
      description="Courses, competitions and internship training I have completed."
    >
      <div className="space-y-10">
        <CredentialList heading="Certifications and hackathons" items={certifications} />
        <CredentialList heading="Internship training" items={internships} />
      </div>
    </Section>
  )
}
