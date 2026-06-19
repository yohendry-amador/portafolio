import Image from 'next/image'
import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, XIcon } from './brand-icons'
import { Reveal } from './reveal'

const stats = [
  { value: '5+', label: 'Proyectos Completados', color: 'text-secondary' },
  { value: '1k+', label: 'Commits en GitHub', color: 'text-primary' },
]

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yohendry-amador-a17046204/', Icon: LinkedinIcon },
  { label: 'GitHub', href: 'https://github.com/yohendry-amador', Icon: GithubIcon },
  { label: 'X', href: 'https://x.com', Icon: XIcon },
  { label: 'Email', href: 'mailto:Eyoendry@gmail.com', Icon: Mail },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] px-6 py-24">
      <div className="grid items-center gap-16 md:grid-cols-2">
        <Reveal className="relative">
          <div className="glass-card aspect-square overflow-hidden rounded-2xl p-4">
            <Image
              src="/portrait.png"
              alt="Retrato profesional del desarrollador en un estudio oscuro con iluminación azul"
              width={600}
              height={600}
              className="h-full w-full rounded-xl object-cover grayscale transition-all duration-700 hover:grayscale-0"
            />
          </div>
          <div className="glass-card glow-accent absolute -bottom-6 -right-6 rounded-2xl p-6">
            <div className="font-heading text-5xl font-bold leading-none text-primary">1+</div>
            <div className="text-sm uppercase tracking-wide text-on-surface-variant">
              Años de Experiencia
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mb-8 flex items-center gap-4 font-heading text-4xl font-semibold tracking-tight">
            <span className="h-[2px] w-12 bg-primary" />
            Sobre Mí
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-on-surface-variant text-pretty">
            Soy desarrollador Full Stack enfocado en la creación de aplicaciones empresariales y
            plataformas SaaS. Actualmente me especializo en arquitecturas modernas basadas en React,
            NestJS, PostgreSQL y Docker.
          </p>
          <p className="mb-8 text-lg leading-relaxed text-on-surface-variant opacity-80 text-pretty">
            Mi enfoque se centra en la escalabilidad, el rendimiento y la mantenibilidad del código.
            Creo firmemente que una buena arquitectura es la base de cualquier producto exitoso.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-4">
                <div className={`font-heading text-2xl font-semibold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div id="contact" className="mt-20 scroll-mt-28 text-center">
          <p className="mb-6 text-sm font-medium uppercase tracking-widest text-on-surface-variant">
            Conecta conmigo
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            {socials.map(({ label, href, Icon }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{ animationDelay: `${i * 120}ms` }}
                className="group relative flex size-14 animate-bounce-in items-center justify-center rounded-2xl border border-border bg-surface-low text-on-surface-variant transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:bg-primary hover:text-on-primary hover:shadow-[0_0_28px_rgba(192,193,255,0.45)]"
              >
                <Icon className="size-6 transition-transform duration-300 group-hover:scale-110" />
                <span className="pointer-events-none absolute -bottom-9 whitespace-nowrap rounded-md bg-surface-variant px-2 py-1 text-xs text-on-surface opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
