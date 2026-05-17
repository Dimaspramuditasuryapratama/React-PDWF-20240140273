import { profile, experiences } from '../data'

export default function About() {
  return (
    <section id="tentang" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag">// tentang saya</span>
          <h2 className="section-title">Siapa Saya?</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=450&fit=crop"
                alt="Workspace coding"
                className="w-full rounded-2xl border border-primary/20 block"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent rounded-2xl" />
            </div>

            {/* Experience badge */}
            <div className="absolute -bottom-5 -right-5 bg-primary rounded-2xl p-4 text-center shadow-xl shadow-primary/30">
              <span className="block text-3xl font-bold font-mono text-white">2+</span>
              <span className="text-xs text-white/80">Tahun Pengalaman</span>
            </div>

            {/* Decorative dots */}
            <div className="absolute -top-4 -left-4 w-20 h-20 grid grid-cols-4 gap-1 opacity-30">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-primary" />
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">
              Frontend Developer berbasis di Yogyakarta
            </h3>
            <p className="text-white/50 leading-relaxed mb-4">
              Saya adalah mahasiswa semester 6 Teknik Informatika yang memiliki ketertarikan
              mendalam pada dunia pengembangan web. Dengan pengalaman lebih dari 2 tahun,
              saya telah membangun berbagai proyek mulai dari landing page sederhana hingga
              aplikasi web yang kompleks.
            </p>
            <p className="text-white/50 leading-relaxed mb-8">
              Saat ini saya sedang mendalami{' '}
              <span className="text-primary font-medium">React JS</span>,{' '}
              <span className="text-primary font-medium">Tailwind CSS</span>, dan{' '}
              <span className="text-primary font-medium">Vite</span>{' '}
              untuk menciptakan pengalaman pengguna yang luar biasa.
            </p>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: 'Nama', value: profile.name },
                { label: 'NIM',  value: profile.nim },
                { label: 'Email', value: profile.email },
                { label: 'Lokasi', value: profile.location },
              ].map((item) => (
                <div key={item.label} className="bg-white/[0.03] rounded-xl p-3 border border-primary/10">
                  <span className="text-[10px] uppercase tracking-widest text-white/30 block mb-1">{item.label}</span>
                  <span className="text-sm font-medium text-white/80 truncate block">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Download CV button */}
            <button className="btn-primary inline-flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2v8M4 7l4 4 4-4M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Unduh CV
            </button>
          </div>
        </div>

        {/* Timeline pengalaman */}
        <div className="mt-20">
          <h3 className="text-center text-xl font-semibold mb-10 text-white/80">Pengalaman</h3>
          <div className="relative max-w-3xl mx-auto">
            {/* Line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-primary/20" />

            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-16 pb-10 last:pb-0">
                {/* Dot */}
                <div className="absolute left-4 top-1 w-4 h-4 rounded-full bg-primary border-4 border-dark shadow-lg shadow-primary/30" />
                {/* Year badge */}
                <span className="inline-block text-xs font-mono text-primary bg-primary/10 border border-primary/20 rounded-full px-3 py-0.5 mb-2">
                  {exp.year}
                </span>
                <h4 className="font-semibold text-white mb-0.5">{exp.title}</h4>
                <p className="text-sm text-primary/70 mb-2">{exp.company}</p>
                <p className="text-sm text-white/40 leading-relaxed">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
