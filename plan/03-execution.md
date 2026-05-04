# Execution — Markus Hutagalung

## Step 1: Membuat Struktur HTML Semantik

### Prompt
Buatkan saya struktur HTML5 semantik untuk portfolio Data Analyst (single page). Sertakan meta tags untuk responsive, link Google Fonts (Syne dan Space Mono). Struktur section: Hero, About, Skills, Projects, Education, Contact. Gunakan tag semantik seperti nav, section, dan footer.

### RTCC-O Check
- R: ✅
- T: ✅
- C: ✅
- C: ✅
- O: ✅

### Review
- [✅] Sesuai constraints? (Menggunakan tag `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- [✅] Format sesuai?
- [✅] Bisa dipahami?

---

## Step 2: Styling CSS dengan Tema Dark & Cyan/Purple

### Prompt
Berdasarkan struktur HTML, buatkan file `style.css`. Gunakan variabel CSS untuk warna: `--bg: #0a0c10`, `--accent: #00e5ff`, `--accent2: #7c3aed`. Buat desain mobile-first, grid untuk section skills dan projects, serta styling untuk elemen form contact. Jangan lupa tambahkan transisi hover yang mulus.

### RTCC-O Check
- R: ✅
- T: ✅
- C: ✅
- C: ✅
- O: ✅

### Review
- [✅] Sesuai constraints? (Mobile-first responsif, tanpa framework eksternal, tidak ada horizontal scroll)
- [✅] Format sesuai?
- [✅] Bisa dipahami?
- Changes: Menggunakan CSS Grid (`auto-fill, minmax`) agar card projects dan skills responsif tanpa terlalu banyak media queries.

---

## Step 3: Menambahkan Interaktivitas JavaScript

### Prompt
Buatkan file `script.js` menggunakan Vanilla JS murni. Tambahkan dua fitur:
1. Efek "Typing" (live typing cursor) untuk teks role di Hero section ("Data Analyst", "BI Developer", dll).
2. Efek "Scroll Reveal" menggunakan `IntersectionObserver` agar elemen muncul secara perlahan (fade-in & slide-up) saat pengguna scroll ke bawah, termasuk animasi loading untuk skill bar.

### RTCC-O Check
- R: ✅
- T: ✅
- C: ✅
- C: ✅
- O: ✅

### Review
- [✅] Sesuai constraints? (Hanya menggunakan Vanilla JavaScript murni sesuai output yang disepakati)
- [✅] Format sesuai?
- [✅] Bisa dipahami?
- Changes: Menambahkan timeout pada skill bar fill agar beranimasi setelah elemen muncul (reveal).
