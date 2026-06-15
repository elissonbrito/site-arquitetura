import { useState, useEffect } from 'react'

export default function Modal({ project, onClose }) {
  const [idx, setIdx] = useState(0)
  const { images, title, category, year } = project

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIdx(i => (i + 1) % images.length)
      if (e.key === 'ArrowLeft')  setIdx(i => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [images.length, onClose])

  return (
    <div
      className="fixed inset-0 z-[200] bg-ink/95 flex flex-col items-center justify-center p-4 md:p-10"
      onClick={onClose}
    >
      {/* Header */}
      <div
        className="w-full max-w-4xl flex items-center justify-between mb-4"
        onClick={e => e.stopPropagation()}
      >
        <div>
          <p className="font-display text-white text-xl font-light">{title}</p>
          <p className="text-white/50 text-xs tracking-[.1em] uppercase mt-0.5">{category} · {year}</p>
        </div>
        <button
          onClick={onClose}
          className="text-white/50 hover:text-white transition-colors text-2xl leading-none p-2"
          aria-label="Fechar"
        >
          ×
        </button>
      </div>

      {/* Image */}
      <div
        className="relative w-full max-w-4xl"
        onClick={e => e.stopPropagation()}
      >
        <img
          src={images[idx]}
          alt={title}
          className="w-full max-h-[70vh] object-contain"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={() => setIdx(i => (i - 1 + images.length) % images.length)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 border border-white/20 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all"
              aria-label="Anterior"
            >
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 1L3 6l5 5"/></svg>
            </button>
            <button
              onClick={() => setIdx(i => (i + 1) % images.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 border border-white/20 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all"
              aria-label="Próximo"
            >
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 1l5 5-5 5"/></svg>
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 mt-4" onClick={e => e.stopPropagation()}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-12 h-8 overflow-hidden border-2 transition-all ${i === idx ? 'border-white' : 'border-transparent opacity-50 hover:opacity-75'}`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <p className="text-white/30 text-xs mt-4">Pressione Esc para fechar · ← → para navegar</p>
    </div>
  )
}
