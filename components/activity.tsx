import { BadgeCheck } from 'lucide-react'
import { Reveal } from './reveal'

// Deterministic pseudo-random levels to avoid hydration mismatch.
function buildCells(count: number) {
  const cells: number[] = []
  let seed = 1337
  for (let i = 0; i < count; i++) {
    seed = (seed * 9301 + 49297) % 233280
    cells.push(seed / 233280)
  }
  return cells
}

const cells = buildCells(12 * 7)

function levelClass(v: number) {
  if (v > 0.8) return 'bg-secondary'
  if (v > 0.5) return 'bg-primary'
  if (v > 0.2) return 'bg-primary/30'
  return 'bg-surface-variant'
}

export function Activity() {
  return (
    <section className="border-y border-border bg-surface-low/30 py-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 md:grid-cols-2">
        <Reveal>
          <h2 className="mb-8 font-heading text-4xl font-semibold tracking-tight">GitHub Activity</h2>
          <div className="glass-card rounded-2xl p-6">
            <div className="mb-4 grid grid-cols-12 gap-1">
              {cells.map((v, i) => (
                <div key={i} className={`aspect-square w-full rounded-sm ${levelClass(v)}`} />
              ))}
            </div>
            <div className="flex items-center justify-between text-sm text-on-surface-variant">
              <span>Less</span>
              <div className="flex gap-1">
                <div className="size-3 rounded-sm bg-surface-variant" />
                <div className="size-3 rounded-sm bg-primary/30" />
                <div className="size-3 rounded-sm bg-primary" />
                <div className="size-3 rounded-sm bg-secondary" />
              </div>
              <span>More</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="flex flex-col gap-8">
          <h2 className="font-heading text-4xl font-semibold tracking-tight">Certifications</h2>
          <a
            href="/certifications/Desarrollador%20Python%20Asociado.pdf"
            download
            className="glass-card flex items-center gap-6 rounded-2xl p-6 transition hover:bg-surface/60 hover:shadow-lg"
          >
            <div className="glow-accent flex size-20 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
              <BadgeCheck className="size-9" />
            </div>
            <div>
              <h4 className="font-heading text-2xl font-semibold">Associate Python Developer</h4>
              <p className="text-on-surface-variant">DataCamp</p>
              <span className="text-sm font-medium text-secondary"></span>
            </div>
          </a>
          <a
            href="/certifications/Desarrollador%20Python.pdf"
            download
            className="glass-card flex items-center gap-6 rounded-2xl p-6 transition hover:bg-surface/60 hover:shadow-lg"
          >
            <div className="glow-accent flex size-20 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
              <BadgeCheck className="size-9" />
            </div>
            <div>
              <h4 className="font-heading text-2xl font-semibold">Python Developer</h4>
              <p className="text-on-surface-variant">DataCamp</p>
              <span className="text-sm font-medium text-secondary"></span>
            </div>
          </a>
          <a
            href="/certifications/Associate%20AI%20Engineer%20para%20desarrolladores.pdf"
            download
            className="glass-card flex items-center gap-6 rounded-2xl p-6 transition hover:bg-surface/60 hover:shadow-lg"
          >
            <div className="glow-accent flex size-20 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
              <BadgeCheck className="size-9" />
            </div>
            <div>
              <h4 className="font-heading text-2xl font-semibold">Associate AI Engineer for Developers</h4>
              <p className="text-on-surface-variant">DataCamp</p>
              <span className="text-sm font-medium text-secondary"></span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
