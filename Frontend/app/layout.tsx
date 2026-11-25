import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";

import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const heading = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const DESCRIPTION =
  "Auberge du Fauxcalm, auberge de montagne fictive : site de démonstration avec réservation en ligne, paiement par carte et facture automatique. Réalisé par Hugo Calmels.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Auberge du Fauxcalm",
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Auberge du Fauxcalm",
    description: DESCRIPTION,
    url: "/",
    siteName: "Auberge du Fauxcalm",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${heading.variable}`}>
      <body>{children}</body>
    </html>
  );
}
