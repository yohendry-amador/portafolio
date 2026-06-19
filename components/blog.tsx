import { FileText, Workflow } from 'lucide-react'
import { Reveal } from './reveal'

const posts = [
  {
    icon: FileText,
    meta: 'DOCKER • 5 MIN READ',
    title: 'Cómo usar Docker con NestJS',
    excerpt:
      'Optimiza tu flujo de trabajo local y garantiza la consistencia en producción con contenedores.',
  },
  {
    icon: Workflow,
    meta: 'ARCHITECTURE • 8 MIN READ',
    title: 'Arquitectura de Microservicios',
    excerpt:
      'Desafíos comunes y mejores prácticas para migrar de un monolito a una arquitectura distribuida.',
  },
]

export function Blog() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24">
      <Reveal>
        <h2 className="mb-16 text-center font-heading text-4xl font-semibold tracking-tight">
          Blog Técnico
        </h2>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        {posts.map((post, i) => (
          <Reveal key={post.title} delay={i * 70}>
            <article className="group cursor-pointer">
              <div className="glass-card flex items-start gap-6 rounded-2xl p-6 transition-all group-hover:bg-surface-variant">
                <div className="hidden text-primary sm:block">
                  <post.icon className="size-9" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="mb-2 text-sm font-medium tracking-wide text-secondary">
                    {post.meta}
                  </div>
                  <h3 className="mb-3 font-heading text-2xl font-semibold transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="line-clamp-2 text-on-surface-variant text-pretty">{post.excerpt}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
