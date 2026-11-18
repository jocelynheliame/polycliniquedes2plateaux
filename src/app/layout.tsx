import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Polyclinique des II Plateaux — proposition de design non officielle",
  description:
    "Proposition de design pour la Polyclinique des II Plateaux, Cocody, Abidjan. Urgences 24h/24, 7j/7. Site non officiel.",
  // Démonstration : ce n'est pas le site de la clinique, il ne doit pas être référencé à sa place.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "Polyclinique des II Plateaux — proposition de design non officielle",
    description: "Proposition de design pour la Polyclinique des II Plateaux, Cocody, Abidjan. Site non officiel.",
  },
};

export const viewport: Viewport = {
  themeColor: "#073d40",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
