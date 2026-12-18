import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { LanguageProvider, SkipLink } from "@/components/LanguageProvider";

import "./globals.css";

const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;
if (
  siteUrl &&
  (!["https:", "http:"].includes(siteUrl.protocol) ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash)
) {
  throw new Error("SITE_URL must be an HTTP(S) origin without a path, query, or fragment.");
}

const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const metadataBase =
  siteUrl ??
  (vercelProductionUrl
    ? new URL(`https://${vercelProductionUrl}`)
    : new URL("http://localhost:3000"));
const isProductionDeployment = process.env.VERCEL_ENV === "production";
const siteTitle = "MY-PORTFOLIO | Interactive Developer Portfolio";
const siteDescription =
  "Explore projects, experience, and interactive experiments in a thoughtful developer portfolio.";
const socialImage = new URL("/opengraph-image", metadataBase).toString();

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | MY-PORTFOLIO",
  },
  metadataBase,
  description: siteDescription,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MY-PORTFOLIO",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
  },
  robots: {
    index: isProductionDeployment,
    follow: isProductionDeployment,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F3EC",
  colorScheme: "light",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <SkipLink />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
