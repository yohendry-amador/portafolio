import Image from 'next/image'
import { ArrowRight, Link as LinkIcon, Code } from 'lucide-react'
import { Reveal } from './reveal'

const featured = [
  {
    title: 'AeroMind AI',
    image: '/project-drones.png',
    alt: 'Dashboard de gestión de drones con telemetría en tiempo real',
    description:
      'Sistema de Gestión de Drones con telemetría en tiempo real. Arquitectura distribuida para procesamiento de datos a baja latencia.',
    tags: ['NestJS', 'Redis', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'SaaS Gestión de Inventario',
    image: '/project-inventory.png',
    alt: 'Dashboard SaaS de gestión de inventario empresarial',
    description:
      'Plataforma empresarial con CRUD avanzado, reportes dinámicos y exportación masiva de datos. Enfoque en UX y rendimiento.',
    tags: ['React', 'NestJS', 'Prisma', 'AWS S3'],
  },
]

const compact = [
  {
    title: 'Sistema de Reservas',
    description:
      'Flujo completo de reservas con integración de pagos segura mediante Stripe. Arquitectura Serverless para escalabilidad.',
    tags: ['Next.js', 'Stripe', 'Serverless'],
  },
  {
    title: 'Microservicios API Gateway',
    description:
      'Gateway centralizado con RabbitMQ para comunicación asíncrona, Rate Limiting y monitoreo con Prometheus.',
    tags: ['RabbitMQ', 'Docker', 'Go'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="bg-surface-lowest/50 py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="mb-4 font-heading text-4xl font-semibold tracking-tight">
              Proyectos Destacados
            </h2>
            <p className="text-on-surface-variant">Ingeniería aplicada a soluciones reales.</p>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-medium text-primary transition-all hover:gap-4"
          >
            Ver todos los proyectos <ArrowRight className="size-4" />
          </a>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.title} delay={i * 80}>
              <article className="glass-card glass-card-hover group h-full overflow-hidden rounded-2xl">
                <div className="relative aspect-video overflow-hidden bg-surface-variant">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60" />
                </div>
                <div className="p-8">
                  <div className="mb-4 flex items-start justify-between">
                    <h3 className="font-heading text-2xl font-semibold">{project.title}</h3>
                    <div className="flex gap-2 text-on-surface-variant">
                      <LinkIcon className="size-5 cursor-pointer transition-colors hover:text-primary" />
                      <Code className="size-5 cursor-pointer transition-colors hover:text-primary" />
                    </div>
                  </div>
                  <p className="mb-6 text-on-surface-variant text-pretty">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-surface-variant px-2 py-1 font-mono text-xs text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {compact.map((project, i) => (
            <Reveal key={project.title} delay={(i + 2) * 80}>
              <article className="glass-card glass-card-hover h-full rounded-2xl p-8">
                <h3 className="mb-4 font-heading text-2xl font-semibold">{project.title}</h3>
                <p className="mb-6 text-on-surface-variant text-pretty">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-surface-variant px-2 py-1 font-mono text-xs text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
