import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "Vivek Rathod, Creative Director",
  description: "Portfolio of Vivek Rathod, creative director: brand positioning, reel direction, ad shoots and Instagram pages.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wdth,wght@125,900&family=Inter+Tight:wght@300..700&family=Jost:wght@500..700&family=Khand:wght@700&family=VT323&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
