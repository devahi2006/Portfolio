// Shared wrapper for every content section.
// layout="split": title sits in a sticky left column. layout="stack": title above full-width content.
export default function Section({ id, title, description, layout = 'split', children }) {
  const headingId = `${id}-heading`

  const heading = (
    <div>
      <h2 id={headingId} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-3 max-w-sm text-muted">{description}</p>}
    </div>
  )

  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line/70 py-20 sm:py-28">
      <div className="container-page">
        {layout === 'split' ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">{heading}</div>
            </div>
            <div className="lg:col-span-8">{children}</div>
          </div>
        ) : (
          <>
            <div className="mb-12">{heading}</div>
            {children}
          </>
        )}
      </div>
    </section>
  )
}
