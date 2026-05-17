import { useState } from 'react'
import { projects } from '../data'

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`card overflow-hidden cursor-pointer group transition-all duration-300 ${
        hovered ? '-translate-y-2 shadow-xl shadow-black/40' : ''
      }`}
      style={{ borderColor: hovered ? project.color + '60' : undefined }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={project.img}
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${hovered ? 'scale-110' : 'scale-100'}`}
        />
        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-black/70 flex items-center justify-center gap-3 transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <a
            href={project.demo}
            className="text-xs font-semibold bg-white text-black px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-colors"
            onClick={e => e.stopPropagation()}
          >
            Live Demo
          </a>
          <a
            href={project.github}
            className="text-xs font-semibold border border-white/60 text-white px-4 py-2 rounded-full hover:border-primary hover:text-primary transition-colors"
            onClick={e => e.stopPropagation()}
          >
            GitHub
          </a>
        </div>
        {/* Category badge */}
        <span
          className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ background: project.color + '33', color: project.color }}
        >
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-semibold text-white mb-2">{project.title}</h3>
        <p className="text-xs text-white/40 leading-relaxed mb-4">{project.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="tech-badge text-[10px]"
              style={{ background: project.color + '18', color: project.color }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const filters = ['Semua', 'Frontend', 'Fullstack']

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('Semua')

  const filtered = activeFilter === 'Semua'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="proyek" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="section-tag">// proyek</span>
          <h2 className="section-title">Karya Terbaru</h2>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === f
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        {/* More button */}
        <div className="text-center mt-12">
          <button className="btn-outline inline-flex items-center gap-2">
            Lihat Semua Proyek
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
