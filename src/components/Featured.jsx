import { useState, useEffect, useCallback } from 'react'
import { projects } from '../data/projects'
import { useReveal } from '../hooks/useReveal'

const slides = projects.filter(p => p.featured).flatMap(p =>
  p.images.map(img => ({ img, title: p.title, category: p.category, year: p.year }))
)

export default function Featured() {
  const [current, setCurrent] = useState(0)
  const labelRef = useReveal()
  const cardRef  = useReveal()

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), [])
  const prev = useCallback(() => setCurrent(c => (c - 1 + slides.length) % slides.length), [])

  useEffect(() => {
    const id = setInterval(next, 4000)
    return () => clearInterval(id)
  }, [next])

  return (
    <section id="destaques" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Label */}
        <div ref={labelRef} className="reveal flex items-center gap-4 mb-12">
          <span className="text-[.65rem] tracking-widest2 uppercase text-ink-40">Projetos em destaque</span>
          <div className="flex-1 h-px bg-ink-8" />
        </div>

        {/* Slide */}
        <div ref={cardRef} className="reveal grid md:grid-cols-[1fr_auto] gap-8 items-end">
          <div className="relative overflow-hidden aspect-[16/9] md:aspect-[4/3] bg-mist">
            {slides.map((s, i) => (
              <img
                key={i}
                src={s.img}
                alt={s.title}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  i === current ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}

            {/* caption overlay */}
            <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-ink/60 to-transparent">
              <p className="font-display text-white text-2xl md:text-3xl font-light">
                {slides[current].title}
              </p>
              <p className="text-white/60 text-xs tracking-[.1em] uppercase mt-1">
                {slides[current].category} · {slides[current].year}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex md:flex-col items-center gap-4">
            {/* Progress */}
            <div className="flex md:flex-col gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-ink w-5 h-1.5 md:w-1.5 md:h-5'
                      : 'bg-ink/20 w-1.5 h-1.5'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex md:flex-col gap-2 ml-auto md:ml-0">
              <button
                onClick={prev}
                className="w-10 h-10 border border-ink-14 rounded-full flex items-center justify-center hover:border-ink hover:bg-ink hover:text-canvas transition-all duration-200 text-ink-55"
                aria-label="Anterior"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M8 1L3 6l5 5" />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-10 h-10 border border-ink-14 rounded-full flex items-center justify-center hover:border-ink hover:bg-ink hover:text-canvas transition-all duration-200 text-ink-55"
                aria-label="Próximo"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 1l5 5-5 5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
