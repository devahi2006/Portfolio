import { GraduationCap } from 'lucide-react'
import { education } from '../data/site'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education" title="Education" description="Where I’m studying and when I graduate.">
      <div className="flex flex-col justify-between gap-8 rounded-3xl border border-line bg-surface p-7 sm:flex-row sm:items-center sm:p-10">
        <div className="flex gap-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
            <GraduationCap size={24} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">{education.degree}</h3>
            <p className="mt-1 text-muted">{education.college}</p>
            <p className="mt-1 text-muted">Graduating {education.graduation}</p>
          </div>
        </div>
        <div className="sm:text-right">
          <p className="font-display text-5xl font-semibold text-accent">{education.cgpa}</p>
          <p className="text-sm text-muted">CGPA</p>
        </div>
      </div>
    </Section>
  )
}
