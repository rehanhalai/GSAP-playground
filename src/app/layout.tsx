import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  display: "swap", // 'swap' ensures fallback font is used while Montserrat loads
  variable: "--font-montserrat", // Optional: Define a CSS variable
});

export const metadata: Metadata = {
  title: "AXIS & VOID",
  description: "A playground for GSAP and Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}
