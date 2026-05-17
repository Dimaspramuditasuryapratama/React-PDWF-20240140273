import { profile } from '../data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-primary/10 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono font-bold text-lg">
          <span className="text-primary">&lt;</span>
          {profile.name.split(' ')[0]}
          <span className="text-primary">/&gt;</span>
        </div>

        <p className="text-xs text-white/30 text-center">
          © {year} {profile.name} · Dibuat dengan ❤️ menggunakan{' '}
          <span className="text-primary font-medium">React + Vite + Tailwind CSS</span>
        </p>

        <p className="text-xs font-mono text-primary/60">
          PDW · UMY · {profile.nim}
        </p>
      </div>
    </footer>
  )
}
