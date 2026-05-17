# Portfolio Website — React + Vite + Tailwind CSS

**Tugas Praktikum PDW — Modul 14**  
Nama: Dimas Pramudita Surya Pratama | NIM: 20240140273

---

## 🚀 Cara Menjalankan Project

### Prasyarat
- Node.js versi 18+ ([download](https://nodejs.org/))
- npm atau yarn

### Langkah-langkah

```bash
# 1. Masuk ke folder project
cd portfolio-vite

# 2. Install semua dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka browser di:
#    http://localhost:5173
```

### Build untuk Production
```bash
npm run build
npm run preview
```

---

## 📁 Struktur Project

```
portfolio-vite/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      ← Navigasi + hamburger menu
│   │   ├── Hero.jsx        ← Section beranda
│   │   ├── About.jsx       ← Section tentang + timeline
│   │   ├── Skills.jsx      ← Skill bars + soft skills
│   │   ├── Projects.jsx    ← Grid proyek + filter
│   │   ├── Contact.jsx     ← Form kontak + validasi
│   │   └── Footer.jsx      ← Footer
│   ├── data.js             ← Data statis (array/object)
│   ├── App.jsx             ← Root component
│   ├── main.jsx            ← Entry point
│   └── index.css           ← Tailwind + custom styles
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🛠️ Tech Stack

| Tool | Versi | Fungsi |
|------|-------|--------|
| React | 18.2 | UI Library |
| Vite | 5.x | Build Tool |
| Tailwind CSS | 3.4 | Styling |
| React Router | 6.x | Routing |

---

## ✨ Fitur Website

- **5 Section**: Beranda, Tentang, Keahlian, Proyek, Kontak
- **Responsive**: Mobile, tablet, dan desktop
- **Navbar**: Sticky dengan efek scroll + hamburger menu mobile
- **Skill Bars**: Animasi saat masuk viewport (IntersectionObserver)
- **Filter Proyek**: Filter berdasarkan kategori (Semua / Frontend / Fullstack)
- **Form Kontak**: Validasi input + loading state (tanpa backend)
- **Dark Theme**: Konsisten dengan custom color palette
- **Data Statis**: Semua data tersimpan di `src/data.js`

---

## 📝 Catatan

- Website **tidak terhubung ke backend** — data menggunakan array/object di `src/data.js`
- Untuk mengganti data profil, edit file `src/data.js`
- Komponen dibuat modular agar mudah dikembangkan lebih lanjut
