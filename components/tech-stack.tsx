import { MonitorSmartphone, Server, Database, Cloud, Terminal, Network, ShieldCheck, Activity } from 'lucide-react'
import { Reveal } from './reveal'

const groups = [
  {
    icon: MonitorSmartphone,
    title: 'Frontend Core',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    highlight: 'Tailwind CSS',
  },
  {
    icon: Server,
    title: 'Backend Mastery',
    tags: ['NestJS', 'Node.js', 'GraphQL', 'Microservices'],
    highlight: 'NestJS',
  },
  {
    icon: Database,
    title: 'Data Persistence',
    tags: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch'],
    highlight: '',
  },
  {
    icon: Cloud,
    title: 'Infrastructure',
    tags: ['AWS', 'Docker', 'K8s', 'GitHub Actions'],
    highlight: 'Docker',
  },
]

const smallIcons = [Terminal, Network, ShieldCheck, Activity]

export function TechStack() {
  return (
    <section id="stack" className="mx-auto max-w-[1200px] px-6 py-24">
      <Reveal className="mb-16 text-center">
        <h2 className="mb-4 font-heading text-4xl font-semibold tracking-tight">Stack Tecnológico</h2>
        <p className="text-on-surface-variant">
          Herramientas y tecnologías que domino para construir soluciones de alto nivel.
        </p>
      </Reveal>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        {groups.map((group, i) => (
          <Reveal key={group.title} delay={i * 60} className="col-span-2">
            <div className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-2xl p-8">
              <div className="mb-4 text-primary">
                <group.icon className="size-9" strokeWidth={1.5} />
              </div>
              <h3 className="mb-4 font-heading text-2xl font-semibold">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 font-mono text-xs ${
                      tag === group.highlight
                        ? 'border border-secondary/30 bg-surface-variant text-secondary'
                        : 'bg-surface-variant'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        {smallIcons.map((Icon, i) => (
          <Reveal key={i} delay={240 + i * 50}>
            <div className="glass-card glass-card-hover flex items-center justify-center rounded-2xl p-4 text-on-surface">
              <Icon className="size-7" strokeWidth={1.5} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
