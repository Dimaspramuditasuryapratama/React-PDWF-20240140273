import { profile } from '../data'

export default function Hero({ setActive }) {
  const scrollTo = (id, label) => {
    setActive(label)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="beranda" className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Background blobs */}
      <div className="blob w-[500px] h-[500px] bg-primary top-[-120px] right-[-120px] animate-float" />
      <div className="blob w-[350px] h-[350px] bg-secondary bottom-[-60px] left-[5%] animate-float-delay" />
      <div className="blob w-[200px] h-[200px] bg-accent top-[40%] left-[35%]" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text */}
        <div>
          <p className="text-primary font-medium mb-2 animate-fade-up">
            👋 Halo, saya
          </p>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-3 text-gradient animate-fade-up animate-delay-100">
            {profile.name}
          </h1>
          <h2 className="text-lg text-white/50 font-normal mb-5 animate-fade-up animate-delay-200">
            <span className="border-r-2 border-primary pr-1 animate-blink">
              {profile.role}
            </span>
          </h2>
          <p className="text-white/50 leading-relaxed max-w-lg mb-8 animate-fade-up animate-delay-300">
            {profile.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 mb-10 animate-fade-up animate-delay-400">
            <button
              onClick={() => scrollTo('proyek', 'Proyek')}
              className="btn-primary"
            >
              Lihat Proyek
            </button>
            <button
              onClick={() => scrollTo('kontak', 'Kontak')}
              className="btn-outline"
            >
              Hubungi Saya
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 animate-fade-up animate-delay-500">
            {profile.stats.map((s) => (
              <div key={s.label} className="text-center">
                <span className="block text-3xl font-bold font-mono text-primary">{s.num}</span>
                <span className="text-xs text-white/40">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-full h-full object-cover border-[3px] border-primary animate-morph"
              style={{ borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }}
            />
            {/* Floating badges */}
            <div className="absolute top-2 -right-8 bg-dark-2 border border-primary/30 rounded-full px-4 py-1.5 text-xs font-semibold backdrop-blur-sm shadow-lg animate-float">
              ⚛️ React JS
            </div>
            <div className="absolute -bottom-2 -right-6 bg-dark-2 border border-primary/30 rounded-full px-4 py-1.5 text-xs font-semibold backdrop-blur-sm shadow-lg animate-float-delay">
              🎨 UI/UX
            </div>
            <div className="absolute bottom-10 -left-6 bg-dark-2 border border-primary/30 rounded-full px-4 py-1.5 text-xs font-semibold backdrop-blur-sm shadow-lg animate-float">
              💨 Tailwind
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-xs animate-bounce">
        <span>Scroll</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 3v10M3 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}
