import { Download } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <div className="relative z-10 max-w-4xl">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-primary">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
          </span>
          <span className="text-sm font-medium uppercase tracking-widest">
            Available for new projects
          </span>
        </div>

        <h1 className="mb-6 bg-gradient-to-r from-on-surface via-primary to-secondary bg-clip-text font-heading text-5xl font-bold leading-tight tracking-tight text-transparent text-balance md:text-6xl lg:text-7xl">
          Yohendry Amador
        </h1>

        <p className="mb-8 font-heading text-xl text-on-surface-variant md:text-2xl">
          Full Stack Developer | Backend Engineer | Cloud Enthusiast
        </p>

        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-on-surface-variant opacity-80 text-pretty">
          Desarrollo aplicaciones web escalables utilizando React, NestJS, PostgreSQL, Docker y AWS.
          Arquitecturas limpias para problemas complejos.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/CV/Yohendry%20Amador%20CV.pdf"
            download
            className="flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-heading text-base font-medium text-on-primary transition-all hover:bg-primary-container"
          >
            <Download className="size-5" />
            Descargar CV
          </a>
          <a
            href="#projects"
            className="rounded-xl border border-border bg-surface-low px-8 py-4 font-heading text-base font-medium text-on-surface transition-all hover:bg-surface-variant"
          >
            Ver Proyectos
          </a>
          <a
            href="#contact"
            className="px-4 py-4 font-heading text-base font-medium text-primary underline decoration-primary/30 underline-offset-8 transition-all hover:decoration-primary"
          >
            Contactarme
          </a>
        </div>
      </div>
    </section>
  )
}
