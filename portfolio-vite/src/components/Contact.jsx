import { useState } from 'react'
import { profile } from '../data'

const contactLinks = [
  { icon: '📧', label: 'Email',    value: profile.email,    href: `mailto:${profile.email}` },
  { icon: '📱', label: 'WhatsApp', value: profile.phone,    href: `tel:${profile.phone}` },
  { icon: '📍', label: 'Lokasi',   value: profile.location, href: '#' },
  { icon: '🔗', label: 'LinkedIn', value: profile.linkedin, href: '#' },
  { icon: '🐱', label: 'GitHub',   value: profile.github,   href: '#' },
]

export default function Contact() {
  const [form, setForm] = useState({ nama: '', email: '', subjek: '', pesan: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.nama.trim())  e.nama  = 'Nama wajib diisi'
    if (!form.email.trim()) e.email = 'Email wajib diisi'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Format email tidak valid'
    if (!form.pesan.trim()) e.pesan = 'Pesan wajib diisi'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    // Simulasi pengiriman (tanpa backend)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 1500)
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <section id="kontak" className="py-24 px-6 bg-dark-2/50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag">// kontak</span>
          <h2 className="section-title">Hubungi Saya</h2>
          <p className="text-white/40 mt-3 max-w-md mx-auto text-sm leading-relaxed">
            Punya proyek menarik atau ingin berkolaborasi? Saya selalu terbuka untuk diskusi dan peluang baru!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactLinks.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="flex items-center gap-4 card p-4 card-hover"
              >
                <span className="text-2xl w-10 text-center">{c.icon}</span>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-white/30 block">{c.label}</span>
                  <span className="text-sm text-white/70">{c.value}</span>
                </div>
              </a>
            ))}

            {/* Availability badge */}
            <div className="card p-4 flex items-center gap-3 mt-2">
              <div className="w-3 h-3 rounded-full bg-accent relative">
                <div className="absolute inset-0 rounded-full bg-accent animate-ping opacity-60" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Tersedia untuk Freelance</p>
                <p className="text-xs text-white/40">Respons dalam 24 jam</p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="card p-12 text-center flex flex-col items-center gap-4">
                <span className="text-6xl">✅</span>
                <h3 className="text-xl font-bold text-white">Pesan Terkirim!</h3>
                <p className="text-white/40 text-sm">
                  Terima kasih <strong className="text-white">{form.nama}</strong>! Saya akan segera membalas pesan Anda.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ nama: '', email: '', subjek: '', pesan: '' }) }}
                  className="btn-outline text-sm mt-2"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-8 flex flex-col gap-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-1.5">Nama Lengkap *</label>
                    <input
                      type="text"
                      placeholder="Budi Santoso"
                      className={`input-field ${errors.nama ? 'border-red-500' : ''}`}
                      value={form.nama}
                      onChange={e => handleChange('nama', e.target.value)}
                    />
                    {errors.nama && <p className="text-red-400 text-xs mt-1">{errors.nama}</p>}
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-1.5">Email *</label>
                    <input
                      type="email"
                      placeholder="budi@email.com"
                      className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                      value={form.email}
                      onChange={e => handleChange('email', e.target.value)}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-1.5">Subjek</label>
                  <input
                    type="text"
                    placeholder="Kolaborasi Proyek Web"
                    className="input-field"
                    value={form.subjek}
                    onChange={e => handleChange('subjek', e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-1.5">Pesan *</label>
                  <textarea
                    rows={5}
                    placeholder="Halo, saya ingin mendiskusikan..."
                    className={`input-field resize-none ${errors.pesan ? 'border-red-500' : ''}`}
                    value={form.pesan}
                    onChange={e => handleChange('pesan', e.target.value)}
                  />
                  {errors.pesan && <p className="text-red-400 text-xs mt-1">{errors.pesan}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="10"/>
                      </svg>
                      Mengirim...
                    </>
                  ) : (
                    <>Kirim Pesan 🚀</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
