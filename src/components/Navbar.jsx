import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { site } from '../data/site'
import ThemeToggle from './ThemeToggle'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ theme, onToggleTheme, active }) {
  const [open, setOpen] = useState(false)

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-canvas/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight" aria-label={`${site.name}, back to top`}>
          {site.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'location' : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-ink ${
                active === link.id ? 'bg-sunken text-ink' : 'text-muted'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.resumeUrl}
            download={site.resumeFileName}
            className="btn btn-secondary hidden !px-4 !py-2.5 lg:inline-flex"
          >
            <Download size={16} aria-hidden="true" />
            Resume
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-canvas md:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-4">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-lg font-medium hover:bg-sunken"
              >
                {link.label}
              </a>
            ))}
            <a href={site.resumeUrl} download={site.resumeFileName} className="btn btn-primary mt-3">
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
