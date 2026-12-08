import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'

// Hero visual: your real WeCare screenshot inside a browser frame, linking to the live demo.
// Save the screenshot as public/screenshots/wecare.png. Until it exists, a simple wireframe shows instead.
const SCREENSHOT = '/screenshots/wecare.png'
const wecare = projects.find((p) => p.id === 'wecare')

function Wireframe() {
  return (
    <div aria-hidden="true" className="space-y-3 p-6">
      <div className="flex items-center gap-2">
        <span className="h-6 w-6 rounded-lg bg-accent" />
        <span className="text-sm font-semibold">WeCare</span>
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
          <span className="h-11 w-11 shrink-0 rounded-full bg-accent/15" />
          <div className="flex-1 space-y-2">
            <span className="block h-2.5 w-3/5 rounded-full bg-ink/70" />
            <span className="block h-2 w-2/5 rounded-full bg-line" />
          </div>
          <span className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-fg">Book</span>
        </div>
      ))}
    </div>
  )
}

export default function InspectorMock() {
  const [failed, setFailed] = useState(false)

  return (
    <a
      href={wecare.live}
      target="_blank"
      rel="noopener noreferrer"
      className="group mx-auto block w-full max-w-md overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-accent/10 transition-transform duration-300 hover:-translate-y-1 lg:max-w-none"
    >
      <div aria-hidden="true" className="flex items-center gap-3 border-b border-line bg-sunken px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <div className="flex-1 truncate rounded-full bg-surface px-3 py-1 text-xs text-muted">
          wecare-healthcare.vercel.app
        </div>
      </div>

      <div className="aspect-[16/11] overflow-hidden bg-sunken">
        {failed ? (
          <Wireframe />
        ) : (
          <img
            src={SCREENSHOT}
            alt="WeCare home page"
            width="1600"
            height="1100"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm">
        <span className="font-medium">WeCare, live on Vercel</span>
        <span className="inline-flex items-center gap-1.5 text-accent">
          Open live demo
          <ExternalLink size={14} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </div>
    </a>
  )
}
