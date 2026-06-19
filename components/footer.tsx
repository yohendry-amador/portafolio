const socials = ['LinkedIn', 'GitHub', 'Twitter', 'Dev.to']

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-lowest">
      <div className="mx-auto flex min-h-[120px] max-w-[1200px] flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row md:gap-0">
        <div className="text-center md:text-left">
          <div className="mb-2 font-heading text-2xl font-semibold text-primary">DevPortfolio</div>
          <p className="text-on-surface-variant opacity-60">
            © 2026 Yohendry Amador | Full Stack Developer.
Construyendo soluciones digitales escalables.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {socials.map((social) => (
            <a
              key={social}
              href="#"
              className="text-on-surface-variant transition-all hover:-translate-y-0.5 hover:text-secondary"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
