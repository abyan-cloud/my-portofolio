# MY-PORTFOLIO

Interactive personal developer portfolio dengan English sebagai bahasa default dan dukungan Bahasa Indonesia melalui language switcher. Homepage berurutan dari Hero dan About menuju Skills & Expertise, Selected Projects dengan case study interaktif, Experience & Journey, Interactive Playground, lalu Contact sebagai penutup dalam komposisi editorial sage yang responsif.

Konten personal yang belum diberikan tetap ditandai sebagai placeholder. Tidak ada klaim pendidikan, pengalaman, atau keahlian yang dibuat tanpa materi sumber.

## Selected Projects

RW KITA dan StagePass ditampilkan berdasarkan konteks yang tersedia. Setiap project membuka case study layar penuh dengan navigasi keyboard dan galeri visual. Galeri case study memuat screenshot yang disediakan untuk kedua project dengan copy EN/ID. Artwork abstrak pada kartu project tetap merupakan placeholder, bukan screenshot produk. Detail implementasi, kontribusi, stack, dan tautan yang belum terverifikasi tetap ditandai sebagai pending.

## Experience & Journey

Peta perjalanan interaktif menampilkan pendidikan di SMK Taruna Bhakti (RPL), PKL di Kominfo, serta RW KITA dan StagePass sebagai milestone belajar. Milestone dapat dipilih untuk membuka detail, dijelajahi dengan tombol sebelumnya/berikutnya, dan ditutup dengan tombol atau Escape. Karena tanggal dan rincian pengalaman belum dikonfirmasi, urutannya bersifat konseptual dan periode yang belum diketahui ditandai secara eksplisit.

## Interactive Playground

Playground menyediakan empat eksperimen: token dengan drag horizontal dan momentum, karakter yang mengikuti pointer serta mengganti ekspresi, tipografi yang dapat diatur ulang, dan easter egg tiga tap. Gerakan dekoratif dapat dijeda; reduced motion dihormati. Tidak ada dependency tambahan.

## Contact & footer

Contact menggunakan email, WhatsApp, dan tautan sosial yang dikonfigurasi di `src/data/profile.ts`. Tombol salin email menampilkan status hasilnya; verifikasi kembali tujuan kontak sebelum rilis publik. Footer menyediakan navigasi anchor untuk semua section dan tautan kembali ke atas.

## Menjalankan proyek

```bash
npm run dev
```

Buka `http://localhost:3000`.

## Pemeriksaan kualitas

```bash
npm ci
npm audit
npm run lint
npm run typecheck
npm run build
```

## SEO dan deployment

Metadata Open Graph/Twitter, gambar social preview, halaman 404, `robots.txt`, dan sitemap dibuat dari App Router. Indexing hanya aktif pada deployment Vercel production; preview dan local build ditandai noindex.

Sebelum rilis, verifikasi akurasi data pribadi, kontak, tanggal, dan klaim project di `src/data/`. Atur `SITE_URL` ke origin final hanya pada environment Production di Vercel, lalu pastikan system environment variables diaktifkan agar aturan crawler mengenali Production dengan benar. Langkah deploy dan pemeriksaan pascarilis ada di `docs/DEPLOYMENT_GUIDE.md`. Deployment belum dilakukan.

## Dokumentasi

- `docs/PORTFOLIO_BLUEPRINT.md` — arah produk dan desain.
- `docs/ANIMATION_MAP.md` — pola motion dan interaksi yang sudah diimplementasikan.
- `docs/TECHNICAL_ARCHITECTURE.md` — keputusan teknis dan struktur kode.
- `docs/DEPLOYMENT_GUIDE.md` — prasyarat dan alur deployment Vercel.

Konten personal yang belum diberikan ditandai secara eksplisit sebagai pending pada `src/data`.
