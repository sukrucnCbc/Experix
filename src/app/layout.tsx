import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Eksperix - Değerleme Platformu",
  description: "Yapay zeka destekli gayrimenkul değerleme platformu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${manrope.className} min-h-screen bg-background text-lead-dark antialiased`}>
        {children}
      </body>
    </html>
  );
}
