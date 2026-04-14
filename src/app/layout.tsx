import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "District Renovation | Rénovation & Réhabilitation",
    template: "%s | District Renovation",
  },
  description:
    "Entreprise de rénovation et réhabilitation de vos espaces intérieurs et extérieurs. Second-œuvre, maçonnerie et ravalement depuis 30 ans.",
  keywords: [
    "rénovation",
    "réhabilitation",
    "maçonnerie",
    "ravalement",
    "second-œuvre",
    "enduit à la chaux",
    "aménagement intérieur",
    "rénovation extérieure",
  ],
  authors: [{ name: "District Renovation" }],
  openGraph: {
    title: "District Renovation | Rénovation & Réhabilitation",
    description:
      "Entreprise de rénovation et réhabilitation de vos espaces intérieurs et extérieurs. Depuis 30 ans à votre service.",
    url: "https://www.district-renovation.fr",
    siteName: "District Renovation",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "District Renovation | Rénovation & Réhabilitation",
    description:
      "Entreprise de rénovation et réhabilitation de vos espaces intérieurs et extérieurs. Depuis 30 ans à votre service.",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://www.district-renovation.fr"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
