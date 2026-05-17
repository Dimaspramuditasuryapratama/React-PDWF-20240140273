// src/data.js — Data statis (array/object), tidak perlu backend

export const navItems = ['Beranda', 'Tentang', 'Keahlian', 'Proyek', 'Kontak']

export const skills = [
  { name: 'HTML5',      level: 92, icon: '🌐', category: 'Frontend' },
  { name: 'CSS3',       level: 88, icon: '🎨', category: 'Frontend' },
  { name: 'JavaScript', level: 82, icon: '⚡', category: 'Frontend' },
  { name: 'React JS',   level: 78, icon: '⚛️', category: 'Frontend' },
  { name: 'Tailwind',   level: 85, icon: '💨', category: 'Frontend' },
  { name: 'Vite',       level: 75, icon: '🚀', category: 'Tools' },
  { name: 'Git',        level: 80, icon: '🌿', category: 'Tools' },
  { name: 'Figma',      level: 70, icon: '🎭', category: 'Design' },
]

export const projects = [
  {
    id: 1,
    title: 'E-Commerce App',
    desc: 'Aplikasi belanja online modern dengan fitur keranjang, filter produk, dan sistem pembayaran digital yang terintegrasi.',
    tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=360&fit=crop',
    color: '#6c63ff',
    github: '#',
    demo: '#',
    category: 'Fullstack',
  },
  {
    id: 2,
    title: 'Dashboard Analytics',
    desc: 'Panel analitik real-time dengan grafik interaktif, laporan otomatis, dan monitoring performa bisnis.',
    tech: ['React', 'Chart.js', 'Firebase', 'Tailwind'],
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=360&fit=crop',
    color: '#f64f59',
    github: '#',
    demo: '#',
    category: 'Frontend',
  },
  {
    id: 3,
    title: 'Social Media App',
    desc: 'Platform media sosial sederhana dengan fitur posting, komentar, like, dan profil pengguna.',
    tech: ['React', 'Redux', 'Express', 'PostgreSQL'],
    img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=360&fit=crop',
    color: '#11998e',
    github: '#',
    demo: '#',
    category: 'Fullstack',
  },
  {
    id: 4,
    title: 'Landing Page Startup',
    desc: 'Halaman landing modern untuk startup teknologi dengan animasi smooth dan desain yang eye-catching.',
    tech: ['React', 'Framer Motion', 'Tailwind', 'Vite'],
    img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=360&fit=crop',
    color: '#f9a825',
    github: '#',
    demo: '#',
    category: 'Frontend',
  },
  {
    id: 5,
    title: 'Task Manager App',
    desc: 'Aplikasi manajemen tugas dengan fitur drag-and-drop, reminder, label, dan kolaborasi tim.',
    tech: ['React', 'Zustand', 'Tailwind', 'DnD Kit'],
    img: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=360&fit=crop',
    color: '#00b4d8',
    github: '#',
    demo: '#',
    category: 'Frontend',
  },
  {
    id: 6,
    title: 'Recipe Finder',
    desc: 'Aplikasi pencarian resep masakan dari berbagai penjuru dunia dengan filter bahan dan kategori.',
    tech: ['React', 'REST API', 'Tailwind', 'Vite'],
    img: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=360&fit=crop',
    color: '#e76f51',
    github: '#',
    demo: '#',
    category: 'Frontend',
  },
]

export const experiences = [
  {
    year: '2024',
    title: 'Frontend Developer Intern',
    company: 'PT. Tech Nusa Indonesia',
    desc: 'Membangun UI komponen dengan React dan Tailwind CSS untuk aplikasi internal perusahaan.',
  },
  {
    year: '2023',
    title: 'Web Developer Freelance',
    company: 'Self Employed',
    desc: 'Mengembangkan website untuk klien UMKM lokal, landing page, dan company profile.',
  },
  {
    year: '2022',
    title: 'UI/UX Designer',
    company: 'UKM Teknologi UMY',
    desc: 'Merancang desain antarmuka untuk aplikasi mobile dan web dalam tim mahasiswa.',
  },
]

export const profile = {
  name: 'Dimas Pramudita Surya Pratama',
  nim: '202401*****',
  role: 'Frontend Developer & UI Enthusiast',
  bio: 'Mahasiswa Teknik Informatika semester 4 yang passionate dalam membangun antarmuka web yang indah, responsif, dan interaktif menggunakan teknologi modern.',
  email: 'dimaspramuditas.p@email.com',
  phone: '+62 812-3566-0459',
  location: 'Yogyakarta, Indonesia',
  linkedin: 'linkedin.com/in/DimasPramudita',
  github: 'github.com/DimasPramudita',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  stats: [
    { num: '15+', label: 'Proyek' },
    { num: '2+',  label: 'Tahun' },
    { num: '10+', label: 'Klien' },
  ],
}
