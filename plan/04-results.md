# Final Results — Markus Hutagalung

## Portfolio Info
- **Nama:** Markus Hutagalung
- **Role Target:** Data Engineer / Data Analyst
- **Repository:** [Isi dengan GitHub URL Anda]
- **Live URL:** [Isi dengan GitHub Pages URL Anda]
- **Date:** 04 Mei 2026

---

## Screenshot: Desktop

> *Note: Nanti Anda perlu mengambil screenshot dari tampilan desktop dan menyimpannya di folder `assets`.*
![Desktop View](../assets/desktop-view.png)

---

## Screenshot: Mobile

> *Note: Nanti Anda perlu mengambil screenshot dari tampilan mobile (inspect element) dan menyimpannya di folder `assets`.*
![Mobile View](../assets/mobile-view.png)

---

## What I Learned

1. **RTCC-O Framework:** Menggunakan prompt yang terstruktur (Role, Task, Context, Constraints, Output) sangat membantu mendapatkan hasil AI yang spesifik dan langsung bisa digunakan, tanpa harus banyak revisi.
2. **Semantic HTML:** Saya belajar betapa pentingnya menggunakan elemen seperti `<section>`, `<nav>`, dan `<article>` dibandingkan hanya menggunakan `<div>` di mana-mana. Ini sangat membantu untuk SEO dan aksesibilitas (screen reader).
3. **Mobile-First CSS:** Menulis CSS untuk layar kecil (mobile) terlebih dahulu, lalu menggunakan `@media (min-width: ...)` untuk layar lebih besar, ternyata jauh lebih efisien dan mencegah banyak bug layout dibandingkan cara sebaliknya.

---

## Challenges & Solutions

**Challenge 1: Animasi Skill Bar yang Terlalu Cepat**
Awalnya, animasi progres *skill bar* langsung berjalan saat halaman dimuat, sehingga ketika user scroll ke bawah, animasinya sudah selesai.
**How I Solved:** Saya menggabungkan logika animasi *skill bar* ke dalam `IntersectionObserver` di `script.js`. Animasi width baru di-trigger dengan fungsi `setTimeout` setelah elemen tersebut masuk ke dalam viewport (`isIntersecting`).

**Challenge 2: Horizontal Scrolling karena Padding**
Layout mobile sempat mengalami masalah *horizontal scrolling* saat saya menambahkan padding ke dalam elemen *container*.
**How I Solved:** Memastikan `box-sizing: border-box;` diterapkan pada semua elemen (`*`), dan membatasi `max-width` pada grid untuk mencegah elemen meluap dari batas layar.
