import { Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/site'
import ContactForm from './ContactForm'

const links = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
  { label: 'LinkedIn', value: 'linkedin.com/in/devahigovind', href: site.linkedin, icon: Linkedin, external: true },
  { label: 'GitHub', value: 'github.com/devahi2006', href: site.github, icon: Github, external: true },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line/70 py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="contact-heading" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Let’s talk
          </h2>
          <p className="mt-3 max-w-sm text-muted">
            Hiring, collaborating or just want to say hello? Send a message and I’ll reply by email.
          </p>

          <ul className="mt-8 space-y-3">
            {links.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent/50"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
