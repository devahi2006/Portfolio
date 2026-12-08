import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/site'

const socials = [
  { label: 'GitHub', href: site.github, icon: Github, external: true },
  { label: 'LinkedIn', href: site.linkedin, icon: Linkedin, external: true },
  { label: 'Email', href: `mailto:${site.email}`, icon: Mail, external: false },
]

export default function Footer() {
  return (
    <footer className="border-t border-line/70 py-8">
      <div className="container-page flex flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          {socials.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={external ? `${label} (opens in a new tab)` : label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="grid h-10 w-10 place-items-center rounded-xl text-muted transition-colors hover:bg-sunken hover:text-accent"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-xl text-muted transition-colors hover:bg-sunken hover:text-accent"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
