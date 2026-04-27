import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Galtenberg Küche | Alpine Kulinarik",
  description:
    "Erleben Sie authentische alpine Küche im Herzen der Tiroler Berge. Regionale Zutaten, traditionelle Rezepte und moderne Interpretation.",
  keywords: [
    "Restaurant",
    "Alpine Küche",
    "Tirol",
    "Galtenberg",
    "Gourmet",
    "Österreich",
  ],
};

export const viewport: Viewport = {
  themeColor: "#8b6f4e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${playfair.variable} ${inter.variable} bg-background`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
