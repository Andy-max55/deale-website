import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/data/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Deale — Studio SaaS, Automatisation & Click & Collect sans commission (91)",
    template: "%s | Deale",
  },
  description: siteConfig.description,
  keywords: [
    "Deale",
    "SaaS sur mesure",
    "Click and Collect sans commission",
    "Avis Google NFC QR Code",
    "Automatisation PME",
    "Création SaaS Île-de-France",
    "Évry-Courcouronnes",
    "Logiciel restaurant",
  ],
  authors: [{ name: "Deale Studio", url: siteConfig.url }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Deale — Transformez vos opérations manuelles en systèmes automatisés",
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
