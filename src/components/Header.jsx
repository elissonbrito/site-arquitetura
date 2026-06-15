import { useState, useEffect } from 'react'

const NAV = [
  { label: 'Destaques', href: '#destaques' },
  { label: 'Projetos',  href: '#projetos'  },
  { label: 'Sobre',     href: '#sobre'     },
  { label: 'Contato',   href: '#contato'   },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-canvas/90 backdrop-blur-md border-b border-ink-8 shadow-[0_1px_0_rgba(26,26,24,.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="group flex flex-col leading-none">
          <span className="font-display text-base font-normal tracking-wide">
            Maria Clara Santaballa
          </span>
          <span className="text-[.62rem] tracking-widest2 uppercase text-ink-55 mt-[2px]">
            Arquitetura &amp; Interiores
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-[.72rem] tracking-[.12em] uppercase text-ink-55 hover:text-ink transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#contato"
          className="hidden md:inline-flex items-center gap-2 text-[.72rem] tracking-[.1em] uppercase border border-ink-14 hover:border-ink hover:bg-ink hover:text-canvas px-5 py-2.5 transition-all duration-200 rounded-full"
        >
          Orçamento
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Menu"
        >
          <span className={`block w-5 h-px bg-ink transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-5 h-px bg-ink transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-ink transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-canvas border-b border-ink-8 ${
          menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col px-6 pb-6 pt-2 gap-4">
          {NAV.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[.1em] uppercase text-ink-55 hover:text-ink transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="mt-2 self-start text-[.72rem] tracking-[.1em] uppercase border border-ink-14 px-5 py-2.5 rounded-full hover:bg-ink hover:text-canvas transition-all duration-200"
          >
            Orçamento
          </a>
        </nav>
      </div>
    </header>
  )
}
