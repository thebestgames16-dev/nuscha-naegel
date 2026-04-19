import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nuscha Nägel — Nagelstudio in Reutlingen",
  description:
    "Professionelles Nagelstudio in Reutlingen. Maniküre, Gel-Nägel, Nail-Art, Pediküre & Microblading. Bahnhofstraße 2 · ⭐ 5,0 bei Google.",
  keywords: ["Nagelstudio Reutlingen", "Maniküre Reutlingen", "Gel-Nägel", "Nail-Art", "Microblading", "Nuscha Nägel"],
  openGraph: {
    title: "Nuscha Nägel — Nagelstudio in Reutlingen",
    description: "Professionelles Nagelstudio in Reutlingen · 5,0 Sterne · Bahnhofstraße 2.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfair.variable} ${lato.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
