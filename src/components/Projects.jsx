import { useState } from 'react'
import { projects } from '../data/projects'
import { useReveal } from '../hooks/useReveal'
import Modal from './Modal'

function ProjectCard({ project, index, onOpen }) {
  const ref = useReveal()

  return (
    <div
      ref={ref}
      className="reveal group cursor-none"
      style={{ transitionDelay: `${index * 80}ms` }}
      onClick={() => onOpen(project)}
      data-cursor-hover
    >
      <div className="relative overflow-hidden aspect-[4/3] bg-mist">
        <img
          src={project.images[0]}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          loading="lazy"
        />
        {/* hover overlay */}
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[.68rem] tracking-widest2 uppercase border border-white/60 px-4 py-2">
            Ver projeto
          </span>
        </div>
      </div>

      <div className="pt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display font-light text-xl leading-none">{project.title}</h3>
          <p className="text-ink-40 text-xs tracking-[.08em] uppercase mt-1.5">{project.category}</p>
        </div>
        <span className="text-ink-40 text-xs tracking-[.08em] mt-0.5 shrink-0">{project.year}</span>
      </div>
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const labelRef = useReveal()

  return (
    <section id="projetos" className="py-24 md:py-32 border-t border-ink-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Label */}
        <div ref={labelRef} className="reveal flex items-center gap-4 mb-14">
          <span className="text-[.65rem] tracking-widest2 uppercase text-ink-40">Todos os projetos</span>
          <div className="flex-1 h-px bg-ink-8" />
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
          ))}
        </div>
      </div>

      {selected && <Modal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
