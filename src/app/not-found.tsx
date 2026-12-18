import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  description: "Halaman yang dicari tidak tersedia di MY-PORTFOLIO.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main
      aria-labelledby="not-found-title"
      className="not-found-page"
      id="main-content"
      tabIndex={-1}
    >
      <div className="not-found-content">
        <p className="not-found-code">404 / KELUAR JALUR SEBENTAR</p>
        <h1 id="not-found-title">Halaman ini tidak ditemukan.</h1>
        <p>
          Sepertinya alamat ini bukan bagian dari perjalanan portfolio. Kembali ke halaman utama
          untuk melanjutkan eksplorasi.
        </p>
        <Link className="not-found-home" href="/">
          Kembali ke portfolio <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
