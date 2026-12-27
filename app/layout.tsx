import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "VELORA — Beauty Atelier, Mumbai",
    template: "%s · VELORA",
  },
  description:
    "Premium bridal, party and skincare atelier in Bandra. Book makeup, hair, draping and custom beauty packages with Ananya Kapoor.",
  keywords: [
    "bridal makeup Mumbai",
    "beauty salon Bandra",
    "party makeup",
    "hairstyling",
    "VELORA",
  ],
  openGraph: {
    title: "VELORA — Enhance Your Beauty, Define Your Style.",
    description: "A private beauty atelier for bridal, party and everyday radiance.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Jost:wght@300;400;500;600&display=swap"
        />
      </head>
      <body className="antialiased grain min-h-screen">{children}</body>
    </html>
  );
}
