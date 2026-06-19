import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-sans" });
const inter = Inter({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Restaurant Postkutsch — Gastronomie authentique | Esch-sur-Alzette",
  description: "Restaurant gastronomique fondé en 1987 par Claude Magnin. Cuisine de saison, produits d'exception. #1 TripAdvisor à Esch-sur-Alzette.",
  keywords: ["Postkutsch", "restaurant gastronomique Esch", "Claude Magnin", "Gault&Millau", "cuisine française Luxembourg"],
  openGraph: { title: "Restaurant Postkutsch", description: "Gastronomie authentique depuis 1987.", url: "https://postkutsch.lu", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${cormorant.variable} ${inter.variable} antialiased bg-black text-stone-200`}>
        {children}
      </body>
    </html>
  );
}
