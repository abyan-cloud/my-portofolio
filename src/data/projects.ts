import type { Project } from "@/types/portfolio";

/** Project claims are grounded in the brief and inspected source repositories. */
export const projects: Project[] = [
  {
    slug: "rw-kita",
    name: "RW KITA — Community Information & Administration Platform",
    category: "Project PKL · Kominfo ASTIK",
    status: "pending-content",
    summary:
      "Microsite informasi dan administrasi lingkungan RW dengan pendekatan multi-kelurahan.",
    caseStudy: {
      overview:
        "RW KITA adalah microsite informasi dan administrasi lingkungan RW dengan pendekatan multi-kelurahan. Dikembangkan selama PKL di Kominfo, project ini membantu warga dan pengurus mengakses informasi serta menjalankan proses administrasi melalui sistem digital yang lebih terstruktur.",
      need:
        "Menyatukan informasi lingkungan dan layanan administrasi warga dalam portal yang dapat digunakan pada konteks beberapa kelurahan.",
      approach:
        "Mengembangkan frontend dan backend yang terintegrasi untuk halaman publik, layanan warga, serta pengelolaan konten dan data lingkungan.",
      contribution:
        "Saya menangani keseluruhan pengembangan RW KITA selama PKL, mencakup frontend, backend, dan integrasi sistem sesuai implementasi project.",
      knownContext: [
        "Project PKL · Kominfo ASTIK",
        "Pendekatan multi-kelurahan",
        "Pengembangan end-to-end",
      ],
      featureGroups: [
        {
          status: "implemented",
          items: [
            "Portal publik untuk profil RW, informasi warga, berita, dokumen resmi, potensi wilayah, dan UMKM.",
            "Layanan aspirasi serta permohonan administrasi warga, termasuk pemantauan status dan dokumen pengajuan.",
            "Dashboard berbasis peran Warga, Pengurus, dan Admin untuk mengelola konten, data warga, demografi, serta jadwal.",
          ],
        },
      ],
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MySQL"],
      developmentProcess: [],
      gallery: [
        {
          src: "/images/projects/rw-kita/rw-kita-01-neighborhood-microsite.png",
          alt: "Beranda RW KITA dengan informasi dan layanan digital lingkungan.",
          label: "Microsite Lingkungan",
          note: "Platform digital yang menyajikan identitas lingkungan dan informasi penting dalam satu ruang yang mudah diakses.",
        },
        {
          src: "/images/projects/rw-kita/rw-kita-02-community-information.png",
          alt: "Halaman Informasi Warga RW KITA dengan daftar pengumuman dan berita lingkungan.",
          label: "Informasi Warga",
          note: "Menghadirkan pengumuman, berita, dan informasi lingkungan dalam satu platform.",
        },
        {
          src: "/images/projects/rw-kita/rw-kita-03-user-authentication.png",
          alt: "Tampilan masuk dan pendaftaran akun pada platform RW KITA.",
          label: "Autentikasi Pengguna",
          note: "Antarmuka login dan registrasi untuk mengakses platform RW KITA.",
        },
      ],
      links: [],
    },
  },
  {
    slug: "stagepass",
    name: "StagePass — Event Ticketing Platform",
    category: "Personal Project",
    status: "published",
    summary:
      "Platform event ticketing personal yang berfokus pada pengelolaan event, tiket, struktur aplikasi, dan pengalaman pengguna.",
    caseStudy: {
      overview:
        "StagePass adalah platform event ticketing yang saya rancang dan kembangkan secara mandiri sebagai proyek personal. Aplikasi ini mengeksplorasi pengelolaan event dan tiket dengan fokus pada fungsionalitas sistem, struktur aplikasi, dan pengalaman pengguna.",
      need:
        "Menghubungkan penemuan event, pemesanan tiket, pembayaran, dan validasi tiket dalam satu alur aplikasi web.",
      approach:
        "Frontend Next.js berkomunikasi dengan REST API Express dan database MySQL. Source juga mencakup integrasi pembayaran Midtrans serta alur penerbitan dan check-in tiket.",
      contribution:
        "Saya merancang dan mengembangkan StagePass secara mandiri sebagai personal project.",
      knownContext: [
        "Project pribadi",
        "Demo tersedia · Masih dikembangkan",
      ],
      featureGroups: [
        {
          status: "implemented",
          items: [
            "Pencarian event dan halaman detail.",
            "Registrasi, login, dan pemeriksaan sesi customer.",
            "Reservasi tiket, pembuatan pesanan, dan riwayat pesanan.",
            "Alur pembayaran Midtrans dan penerbitan tiket setelah pembayaran berhasil.",
            "Pengelolaan event dan kategori tiket oleh admin; check-in tiket oleh staff/admin melalui QR atau kode manual.",
          ],
        },
        {
          status: "in-progress",
          items: [],
          note: "Project masih dalam pengembangan; implementasi dan pengujian terus disempurnakan.",
        },
        {
          status: "planned",
          items: [],
          note: "Roadmap fitur berikutnya belum dikonfirmasi.",
        },
      ],
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MySQL", "Midtrans"],
      developmentProcess: [],
      gallery: [
        {
          src: "/images/projects/stagepass/stagepass-01-event-discovery.png",
          alt: "Beranda StagePass untuk menemukan konser dan acara mendatang.",
          label: "Eksplorasi Acara",
          note: "Temukan konser mendatang dan jelajahi berbagai acara melalui pengalaman digital yang praktis.",
        },
        {
          src: "/images/projects/stagepass/stagepass-02-event-details-tickets.png",
          alt: "Halaman jelajah StagePass yang menampilkan informasi dan tiket acara.",
          label: "Detail Acara & Pilihan Tiket",
          note: "Jelajahi informasi acara dan pilihan tiket melalui antarmuka yang terstruktur.",
        },
        {
          src: "/images/projects/stagepass/stagepass-03-login-registration.png",
          alt: "Antarmuka login dan registrasi untuk akun StagePass.",
          label: "Login & Registrasi",
          note: "Pengalaman autentikasi yang sederhana dan intuitif bagi pengguna StagePass.",
        },
      ],
      links: [],
    },
  },
];
