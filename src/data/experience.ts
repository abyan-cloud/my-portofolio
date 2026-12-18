import type { Experience } from "@/types/portfolio";

/** Journey entries use confirmed education, internship, and project information. */
export const experience: Experience[] = [
  {
    id: "education-rpl",
    category: "education",
    title: "Rekayasa Perangkat Lunak (RPL)",
    organization: "SMK Taruna Bhakti",
    description: "Menempuh pendidikan Rekayasa Perangkat Lunak (RPL) di SMK Taruna Bhakti.",
    period: "Perkiraan lulus · 2027",
    status: "Sedang menempuh pendidikan",
    details: [
      "Sekolah: SMK Taruna Bhakti.",
      "Program keahlian: Rekayasa Perangkat Lunak (RPL).",
      "Status: Sedang menempuh pendidikan.",
      "Perkiraan lulus: 2027.",
    ],
    relatedProjects: [],
    visualReference: "education",
  },
  {
    id: "internship-kominfo",
    category: "internship",
    title: "Praktik Kerja Lapangan",
    organization: "Kominfo · ASTIK Division",
    description:
      "Menjalani Praktik Kerja Lapangan di Divisi ASTIK Kominfo dengan keterlibatan dalam pengembangan aplikasi web dan pengujian kualitas layanan digital.",
    period: "27 July 2026 — 27 January 2027",
    status: "Berlangsung",
    details: [
      "RW KITA Development — Menangani keseluruhan pengembangan, termasuk frontend, backend, dan integrasi sistem.",
      "Quality Assurance Testing — Menguji layanan AI pemerintah dan sejumlah website.",
      "Quality Assurance Testing — Mencatat bug dan menyusun laporan hasil pengujian.",
    ],
    relatedProjects: ["rw-kita"],
    visualReference: "internship",
  },
  {
    id: "development-rw-kita",
    category: "development",
    title: "RW KITA",
    organization: "RW KITA",
    description:
      "Microsite informasi dan administrasi lingkungan RW dengan pendekatan multi-kelurahan, dikembangkan selama PKL di Kominfo.",
    period: null,
    status: "Project PKL · Pengembangan end-to-end",
    details: [
      "Menangani keseluruhan pengembangan RW KITA.",
      "Ruang lingkup mencakup frontend, backend, dan integrasi sistem.",
      "Dikembangkan selama PKL di Divisi ASTIK Kominfo.",
    ],
    relatedProjects: ["rw-kita"],
    visualReference: "rw-kita",
  },
  {
    id: "qa-testing",
    category: "development",
    title: "Quality Assurance Testing",
    organization: "Kominfo · ASTIK Division",
    description:
      "Pengujian kualitas layanan AI pemerintah dan sejumlah website selama Praktik Kerja Lapangan.",
    period: null,
    status: "Selama PKL",
    details: [
      "Menguji layanan AI pemerintah dan sejumlah website.",
      "Mencatat temuan bug.",
      "Menyusun laporan hasil pengujian.",
    ],
    relatedProjects: [],
    visualReference: "qa-testing",
  },
  {
    id: "development-stagepass",
    category: "development",
    title: "StagePass",
    organization: "StagePass",
    description:
      "Platform event ticketing yang saya rancang dan kembangkan secara mandiri sebagai personal project; demo tersedia dan pengembangan masih berlangsung.",
    period: null,
    status: "Project pribadi · Demo tersedia · Masih dikembangkan",
    details: [
      "Dirancang dan dikembangkan secara mandiri sebagai personal project.",
      "Demo tersedia; implementasi dan pengujian masih disempurnakan.",
    ],
    relatedProjects: ["stagepass"],
    visualReference: "stagepass",
  },
  {
    id: "development-my-portfolio",
    category: "development",
    title: "MY-PORTFOLIO",
    organization: "MY-PORTFOLIO",
    description:
      "Personal developer portfolio yang menampilkan identitas, pendidikan, pengalaman, keahlian, project, dan eksperimen interaktif.",
    period: null,
    status: "Project pribadi",
    details: [
      "Portfolio ini berfungsi sebagai ruang untuk memperkenalkan perjalanan dan project.",
      "Implementasi mencakup komponen React yang interaktif, responsif, dan mendukung keyboard serta reduced motion.",
    ],
    relatedProjects: [],
    visualReference: "my-portfolio",
  },
];
