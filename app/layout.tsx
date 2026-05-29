import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display"
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Glow & Grace Beauty Salon | Luxury Beauty Parlour",
  description:
    "Glow & Grace Beauty Salon offers premium beauty care, hair styling, bridal makeup, facials, skin treatments, and spa services.",
  keywords: [
    "beauty salon",
    "beauty parlour",
    "bridal makeup",
    "hair styling",
    "facial treatment",
    "skin care"
  ],
  openGraph: {
    title: "Glow & Grace Beauty Salon",
    description:
      "Professional Beauty Care, Hair Styling & Skin Treatments in an elegant luxury salon.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 1067,
        alt: "Luxury beauty salon interior"
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} font-sans text-cocoa antialiased dark:text-pearl`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
