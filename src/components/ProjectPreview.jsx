// Polished placeholder "screenshots" drawn with HTML and Tailwind.
// To use a real screenshot instead, set `image` for that project in src/data/projects.js.

function WeCarePreview() {
  return (
    <div className="flex h-full items-center justify-center bg-sunken p-6">
      <div className="w-full max-w-xs space-y-3 rounded-2xl border border-line bg-surface p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-md bg-accent" />
          <span className="text-xs font-semibold">WeCare</span>
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl border border-line p-2.5">
            <span className="h-9 w-9 shrink-0 rounded-full bg-accent/15" />
            <div className="flex-1 space-y-1.5">
              <span className="block h-2 w-3/5 rounded-full bg-ink/70" />
              <span className="block h-1.5 w-2/5 rounded-full bg-line" />
            </div>
            <span className="rounded-lg bg-accent px-2.5 py-1 text-[10px] font-semibold text-accent-fg">Book</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DrowsinessPreview() {
  return (
    <div className="relative flex h-full items-center justify-center bg-slate-900 p-6">
      <span className="absolute top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-slate-900">
        Drowsiness alert
      </span>
      <div className="relative h-36 w-28 rounded-[50%] border-2 border-sky-300/50">
        <span className="absolute left-3 top-14 h-2.5 w-8 rounded-full border border-emerald-300" />
        <span className="absolute right-3 top-14 h-2.5 w-8 rounded-full border border-emerald-300" />
        <span className="absolute left-6 top-[3.7rem] h-1 w-1 rounded-full bg-emerald-300" />
        <span className="absolute right-6 top-[3.7rem] h-1 w-1 rounded-full bg-emerald-300" />
        <span className="absolute bottom-8 left-1/2 h-1.5 w-8 -translate-x-1/2 rounded-full border border-sky-300/50" />
      </div>
    </div>
  )
}

function EmployeePreview() {
  const lines = ['1  Add employee', '2  View employees', '3  Update employee', '4  Delete employee', '5  Exit']
  return (
    <div className="flex h-full items-center justify-center bg-sunken p-6">
      <div className="w-full max-w-xs overflow-hidden rounded-xl border border-line bg-slate-900 shadow-sm">
        <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <pre className="p-4 font-mono text-[11px] leading-relaxed text-emerald-300">
          {lines.join('\n')}
          {'\n\n'}
          <span className="text-slate-300">Enter your choice:</span>
        </pre>
      </div>
    </div>
  )
}

function InstagramPreview() {
  return (
    <div className="flex h-full items-center justify-center bg-sunken p-6">
      <div className="w-full max-w-[13rem] space-y-3 rounded-2xl border border-line bg-surface p-3 shadow-sm">
        <span className="block h-2.5 w-16 rounded-full bg-ink/70" />
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="h-8 w-8 shrink-0 rounded-full bg-gradient-to-tr from-accent to-signal p-[2px]">
              <span className="block h-full w-full rounded-full bg-surface" />
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={`aspect-square rounded-md ${i % 2 ? 'bg-accent/25' : 'bg-line'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

function TraceLensPreview() {
  const bars = [30, 45, 38, 60, 52, 80, 40, 35, 55, 48, 70, 62]
  const rows = [
    { name: 'API status', ok: true },
    { name: 'Latency', ok: true },
    { name: 'Incident', ok: false },
  ]
  return (
    <div className="flex h-full items-center justify-center bg-sunken p-6 sm:p-8">
      <div className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-surface p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">TraceLens</span>
          <span className="rounded-full bg-signal/10 px-2.5 py-0.5 text-[11px] font-semibold text-signal">Live</span>
        </div>
        <div className="flex h-20 items-end gap-1.5">
          {bars.map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-accent/70" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="space-y-2">
          {rows.map((row) => (
            <div key={row.name} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2">
              <span className={`h-2 w-2 rounded-full ${row.ok ? 'bg-signal' : 'bg-amber-500'}`} />
              <span className="text-xs">{row.name}</span>
              <span className="ml-auto h-1.5 w-12 rounded-full bg-line" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const previews = {
  wecare: WeCarePreview,
  drowsiness: DrowsinessPreview,
  employee: EmployeePreview,
  instagram: InstagramPreview,
  tracelens: TraceLensPreview,
}

export default function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    )
  }
  const Preview = previews[project.id]
  return (
    <div aria-hidden="true" className="h-full w-full">
      {Preview ? <Preview /> : <div className="h-full w-full bg-sunken" />}
    </div>
  )
}
