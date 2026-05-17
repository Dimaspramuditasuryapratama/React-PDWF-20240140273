import { useState, useEffect, useRef } from 'react'
import { skills } from '../data'

function SkillBar({ name, level, icon, delay }) {
  const [width, setWidth] = useState(0)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setWidth(level), delay)
      return () => clearTimeout(t)
    }
  }, [visible, level, delay])

  return (
    <div ref={ref} className="mb-5">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <span className="text-sm font-medium text-white/80 flex-1">{name}</span>
        <span className="font-mono text-xs text-primary">{level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-fill"
          style={{ width: `${width}%`, transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  )
}

const softSkills = [
  { icon: '🎯', title: 'Problem Solver', desc: 'Mampu memecahkan masalah kompleks dengan solusi efisien.' },
  { icon: '🚀', title: 'Fast Learner',   desc: 'Cepat beradaptasi dengan teknologi dan framework baru.' },
  { icon: '🤝', title: 'Team Player',    desc: 'Berpengalaman dalam tim dengan metodologi Agile/Scrum.' },
  { icon: '💡', title: 'Creative',       desc: 'Pendekatan kreatif untuk UI yang unik dan berkesan.' },
]

export default function Skills() {
  const categories = [...new Set(skills.map(s => s.category))]

  return (
    <section id="keahlian" className="py-24 px-6 bg-dark-2/50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag">// keahlian</span>
          <h2 className="section-title">Tech Stack Saya</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Skill bars */}
          <div>
            {categories.map((cat) => (
              <div key={cat} className="mb-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-xs font-mono text-primary uppercase tracking-widest">{cat}</span>
                  <div className="flex-1 h-px bg-primary/20" />
                </div>
                {skills
                  .filter(s => s.category === cat)
                  .map((s, i) => (
                    <SkillBar key={s.name} {...s} delay={i * 100} />
                  ))}
              </div>
            ))}
          </div>

          {/* Right: soft skills + tools */}
          <div className="flex flex-col gap-6">
            {/* Soft skill cards */}
            <div className="grid grid-cols-2 gap-4">
              {softSkills.map((card) => (
                <div key={card.title} className="card card-hover p-5 cursor-default">
                  <span className="text-3xl block mb-3">{card.icon}</span>
                  <h4 className="font-semibold text-sm mb-1">{card.title}</h4>
                  <p className="text-xs text-white/40 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

            {/* Tech cloud */}
            <div className="card p-6">
              <h4 className="text-sm font-semibold text-white/60 mb-4 uppercase tracking-widest">Tools & Tech</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'React', 'Vite', 'Tailwind CSS', 'JavaScript', 'TypeScript',
                  'HTML5', 'CSS3', 'Git', 'GitHub', 'Figma', 'VS Code',
                  'Node.js', 'REST API', 'Postman', 'npm',
                ].map((t) => (
                  <span
                    key={t}
                    className="tech-badge bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
