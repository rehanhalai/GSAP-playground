import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const montserrat = localFont({
  src: [
    {
      path: "../../public/fonts/montserrat-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/montserrat-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-montserrat",
  display: "swap",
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
