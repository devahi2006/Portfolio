import { Download, LayoutGrid, Mail, MapPin } from 'lucide-react'
import { site } from '../data/site'
import Avatar from './Avatar'
import BackgroundDecor from './BackgroundDecor'
import InspectorMock from './InspectorMock'

// The page-load entrance happens only here, as one staggered sequence.
const delay = (ms) => ({ animationDelay: `${ms}ms` })

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <BackgroundDecor />
      <div className="container-page grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="lg:col-span-7">
          <div className="flex animate-rise items-center gap-5" style={delay(0)}>
            <Avatar />
            <div>
              <p className="font-display text-xl font-semibold leading-tight">{site.name}</p>
              <p className="mt-1 max-w-xs text-sm text-muted">{site.roles}</p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin size={14} aria-hidden="true" />
                {site.location}
              </p>
            </div>
          </div>

          <h1
            id="hero-heading"
            className="mt-10 animate-rise text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl"
            style={delay(120)}
          >
            {site.headline}
          </h1>

          <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-muted" style={delay(240)}>
            I’m a passionate Frontend Developer who turns interface designs into fast, responsive React
            applications. I’m finishing my B.E. in Computer Science and Engineering with a CGPA of 8.50,
            and I’m growing into full stack with Java, Spring Boot and MySQL.
          </p>

          <div className="mt-9 flex animate-rise flex-wrap gap-3" style={delay(360)}>
            <a href="#projects" className="btn btn-primary">
              <LayoutGrid size={16} aria-hidden="true" />
              View Projects
            </a>
            <a href={site.resumeUrl} download={site.resumeFileName} className="btn btn-secondary">
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={16} aria-hidden="true" />
              Contact Me
            </a>
          </div>
        </div>

        <div className="animate-rise lg:col-span-5" style={delay(300)}>
          <InspectorMock />
        </div>
      </div>
    </section>
  )
}
