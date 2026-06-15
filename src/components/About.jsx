import { useReveal } from '../hooks/useReveal'

export default function About() {
  const imgRef   = useReveal()
  const textRef  = useReveal()

  return (
    <section id="sobre" className="py-24 md:py-32 bg-ink text-canvas">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[2fr_3fr] gap-12 md:gap-20 items-center">
          {/* Image */}
          <div ref={imgRef} className="reveal">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="/imagens/2.jpeg"
                alt="Maria Clara Santaballa"
                className="w-full h-full object-cover grayscale-[15%]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Text */}
          <div ref={textRef} className="reveal" style={{ transitionDelay: '120ms' }}>
            <p className="text-[.65rem] tracking-widest2 uppercase text-white/40 mb-8">Sobre</p>

            <h2 className="font-display font-light text-white text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em]">
              Cada projeto<br />
              <em className="italic">conta uma história</em>
            </h2>

            <p className="mt-6 text-white/60 text-sm leading-[1.85] max-w-lg">
              Cada projeto é desenvolvido de forma personalizada, respeitando a identidade
              do cliente, a funcionalidade do espaço e a beleza que resiste ao tempo.
            </p>
            <p className="mt-4 text-white/60 text-sm leading-[1.85] max-w-lg">
              Minha abordagem começa por ouvir — entender como você vive, o que você
              valoriza e como o espaço pode traduzir isso em experiências concretas.
              O resultado é uma arquitetura que faz sentido hoje e no futuro.
            </p>

            <div className="mt-10 flex flex-wrap gap-8">
              {[
                { num: '30+', label: 'Projetos entregues' },
                { num: '5',   label: 'Anos de atuação' },
                { num: '100%', label: 'Projetos autorais' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <p className="font-display text-3xl text-white font-light">{num}</p>
                  <p className="text-white/40 text-xs tracking-[.1em] uppercase mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
