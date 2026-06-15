const IconInstagram = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" stroke="none"/>
  </svg>
)

export default function Footer() {
  return (
    <footer className="border-t border-ink-8 py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-ink-40 text-xs tracking-[.06em]">
          © 2025 Maria Clara Santaballa · Todos os direitos reservados
        </p>
        <nav className="flex items-center gap-6">
          {['#destaques','#projetos','#contato'].map((href, i) => (
            <a key={href} href={href} className="text-ink-40 text-[.68rem] tracking-[.1em] uppercase hover:text-ink transition-colors">
              {['Destaques','Projetos','Contato'][i]}
            </a>
          ))}
          <a
            href="https://www.instagram.com/santaballaarquitetura/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-40 hover:text-ink transition-colors flex items-center gap-1.5 text-[.68rem] tracking-[.1em] uppercase"
          >
            <IconInstagram />
            Instagram
          </a>
        </nav>
      </div>
    </footer>
  )
}
