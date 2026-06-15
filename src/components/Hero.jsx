import { useEffect, useRef } from 'react'

export default function Hero() {
  const titleRef = useRef(null)

  // Staggered letter entrance on mount
  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    el.style.opacity = '1'
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-24 pt-32 md:pt-0 overflow-hidden">
      {/* Full-bleed image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/imagens/1.jpeg"
          alt="Projeto em destaque"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 w-full">
        <p
          className="text-[.68rem] tracking-widest2 uppercase text-white/60 mb-5 opacity-0 animate-[fadeUp_.6s_.2s_forwards]"
          style={{ animationFillMode: 'forwards' }}
        >
          Arquitetura contemporânea · Projetos autorais
        </p>

        <h1
          ref={titleRef}
          className="font-display font-light text-white leading-[1.05] tracking-[-0.02em]
                     text-[clamp(3rem,8vw,6.5rem)]
                     opacity-0 animate-[fadeUp_.8s_.35s_forwards]"
          style={{ animationFillMode: 'forwards' }}
        >
          Espaços que<br />
          <em className="italic">traduzem<br />quem você é</em>
        </h1>

        <p
          className="mt-6 max-w-md text-white/70 text-sm md:text-base leading-relaxed font-light
                     opacity-0 animate-[fadeUp_.7s_.55s_forwards]"
          style={{ animationFillMode: 'forwards' }}
        >
          Sou Maria Clara Santaballa, arquiteta apaixonada por transformar
          espaços em experiências. Cada projeto nasce de uma escuta profunda
          e se materializa em ambientes que fazem sentido hoje e no futuro.
        </p>

        <div
          className="mt-8 flex flex-wrap gap-3 opacity-0 animate-[fadeUp_.6s_.7s_forwards]"
          style={{ animationFillMode: 'forwards' }}
        >
          <a
            href="#destaques"
            className="inline-flex items-center gap-2 bg-white text-ink text-[.75rem] tracking-[.1em] uppercase px-6 py-3 rounded-full hover:bg-canvas transition-colors duration-200"
          >
            Ver destaques
          </a>
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 border border-white/40 text-white text-[.75rem] tracking-[.1em] uppercase px-6 py-3 rounded-full hover:border-white/80 transition-colors duration-200"
          >
            Todos os projetos
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-10 hidden md:flex flex-col items-center gap-2 opacity-0 animate-[fadeUp_.6s_1.1s_forwards]" style={{ animationFillMode: 'forwards' }}>
        <span className="text-white/40 text-[.6rem] tracking-[.18em] uppercase writing-vertical" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
        <div className="w-px h-10 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full bg-white/60 animate-[scrollLine_1.8s_1.2s_ease-in-out_infinite]" style={{ height: '40%' }} />
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollLine {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(280%); }
        }
      `}</style>
    </section>
  )
}
