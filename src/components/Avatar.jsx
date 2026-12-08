import { site } from '../data/site'

// Shows your photo when site.photo is set, otherwise an initials placeholder.
export default function Avatar() {
  if (site.photo) {
    return (
      <img
        src={site.photo}
        alt={`Portrait of ${site.name}`}
        width="80"
        height="80"
        className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-accent/40"
      />
    )
  }
  return (
    <div
      role="img"
      aria-label="Profile photo placeholder"
      className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-accent/10 font-display text-2xl font-semibold text-accent ring-2 ring-accent/30"
    >
      {site.initials}
    </div>
  )
}
