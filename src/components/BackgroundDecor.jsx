// Decorative only: two slow-drifting colour washes and a faint dot grid.
export default function BackgroundDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgb(var(--line)) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'linear-gradient(to bottom, black, transparent 80%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 80%)',
        }}
      />
      <div className="absolute -right-24 -top-24 h-[30rem] w-[30rem] animate-drift rounded-full bg-accent/20 blur-3xl dark:bg-accent/15" />
      <div className="absolute -bottom-32 left-[-8rem] h-[26rem] w-[26rem] animate-drift-slow rounded-full bg-signal/15 blur-3xl dark:bg-signal/10" />
    </div>
  )
}
