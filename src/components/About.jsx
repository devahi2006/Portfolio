import { education, site } from '../data/site'
import Section from './Section'

const facts = [
  { label: 'Degree', value: 'B.E. Computer Science and Engineering' },
  { label: 'Graduating', value: education.graduation },
  { label: 'CGPA', value: education.cgpa },
  { label: 'Based in', value: 'Thanjavur, Tamil Nadu' },
]

export default function About() {
  return (
    <Section id="about" title="About me" description="A frontend developer who likes shipping things that real people can use.">
      <div className="space-y-5 text-lg leading-relaxed text-muted">
        <p>
          I’m {site.name}, a Computer Science and Engineering student graduating in {education.graduation}. Frontend
          development is where I enjoy working most: taking a layout and turning it into components that are
          responsive, readable and easy to maintain.
        </p>
        <p>
          I like building applications that do real work, not just pages that look right. WeCare, my healthcare
          appointment platform, is live today, with authentication, doctor discovery and appointment management.
        </p>
        <p>
          To work beyond the browser, I’m building backend skills with Java, JDBC and Spring Boot on top of MySQL, and
          I’m putting them together in TraceLens, a larger full-stack project.
        </p>
      </div>

      <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-surface p-5">
            <dt className="text-sm text-muted">{fact.label}</dt>
            <dd className="mt-1 font-display text-lg font-semibold">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
