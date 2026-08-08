import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christy Ucheibe — Nigerian International Footballer",
  description:
    "Official website of Christy Ucheibe. Nigerian international footballer, defensive midfielder and centre-back. From Kano to Europe, from Benfica to the Super Falcons.",
  keywords: [
    "Christy Ucheibe",
    "Nigerian footballer",
    "Super Falcons",
    "SL Benfica",
    "women's football",
    "WAFCON",
    "defensive midfielder",
  ],
  openGraph: {
    title: "Christy Ucheibe — Nigerian International Footballer",
    description:
      "From Kano to Europe. From Benfica to the Super Falcons. Official website.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
