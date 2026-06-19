'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/60 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-6">
        <span className="font-heading text-2xl font-bold text-on-surface">Yohendry Amador</span>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base text-on-surface-variant transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-primary-container px-6 py-2 text-sm font-medium tracking-wide text-on-primary-container transition-transform hover:scale-95"
          >
            Contact
          </a>
        </div>

        <button
          className="text-on-surface md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-surface/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base text-on-surface-variant transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary-container px-6 py-2 text-center text-sm font-medium tracking-wide text-on-primary-container"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
