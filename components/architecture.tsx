import { LayoutGrid, Network, ListOrdered } from 'lucide-react'
import { Reveal } from './reveal'

const items = [
  {
    icon: LayoutGrid,
    title: 'Monolito Modular',
    description: 'Estructura limpia y desacoplada para un inicio rápido con escalabilidad futura.',
    featured: false,
  },
  {
    icon: Network,
    title: 'Microservicios',
    description:
      'Sistemas distribuidos utilizando Docker, Kubernetes y comunicación mediante colas de mensajes.',
    featured: true,
  },
  {
    icon: ListOrdered,
    title: 'CI/CD Pipeline',
    description: 'Automatización total desde el testeo unitario hasta el despliegue en producción.',
    featured: false,
  },
]

export function Architecture() {
  return (
    <section id="architecture" className="mx-auto max-w-[1200px] px-6 py-24">
      <Reveal className="mb-16 text-center">
        <h2 className="mb-4 font-heading text-4xl font-semibold tracking-tight">
          Arquitectura de Software
        </h2>
        <p className="text-on-surface-variant">Sistemas diseñados para el largo plazo.</p>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 70}>
            <div
              className={`glass-card glass-card-hover h-full rounded-2xl p-8 text-center ${
                item.featured ? 'border-primary/30 shadow-xl shadow-primary/5 md:scale-105' : ''
              }`}
            >
              <div
                className={`mx-auto mb-6 flex size-16 items-center justify-center rounded-full ${
                  item.featured ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
                }`}
              >
                <item.icon className="size-8" strokeWidth={1.5} />
              </div>
              <h4 className="mb-4 font-heading text-2xl font-semibold">{item.title}</h4>
              <p className="text-on-surface-variant opacity-80 text-pretty">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
