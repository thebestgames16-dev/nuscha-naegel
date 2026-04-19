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
  title: "Nuscha Nägel — Elegantes Nagelstudio",
  description:
    "Professionelles Nagelstudio für Maniküre, Gel-Nägel, Nail-Art und Pediküre. Luxuriöse Pflege für schöne Hände und Füße.",
  keywords: ["Nagelstudio", "Maniküre", "Gel-Nägel", "Nail-Art", "Pediküre", "Nuscha Nägel"],
  openGraph: {
    title: "Nuscha Nägel — Elegantes Nagelstudio",
    description: "Luxuriöse Nagelpflege auf höchstem Niveau.",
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
