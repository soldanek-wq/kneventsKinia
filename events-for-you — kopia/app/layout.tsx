import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kinganagiewicz.com"),
  title: {
    default: "Kinga Nagiewicz — Events Atelier | Luxury Event Planning",
    template: "%s — Kinga Nagiewicz Events Atelier",
  },
  description:
    "Kinga Nagiewicz Events Atelier designs luxury weddings, private celebrations, corporate events, and destination events across Europe — personally overseen from first sketch to final toast.",
  keywords: [
    "luxury wedding planner",
    "events atelier",
    "destination wedding planner Europe",
    "corporate event planner Warsaw",
    "Kinga Nagiewicz",
  ],
  authors: [{ name: "Kinga Nagiewicz" }],
  openGraph: {
    title: "Kinga Nagiewicz — Events Atelier",
    description: "Creating unforgettable celebrations. Luxury weddings, private and corporate events across Europe.",
    url: "https://www.kinganagiewicz.com",
    siteName: "Kinga Nagiewicz — Events Atelier",
    images: [{ url: "/images/hero.jpg", width: 2600, height: 1500, alt: "Kinga Nagiewicz Events Atelier" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kinga Nagiewicz — Events Atelier",
    description: "Luxury weddings, private celebrations, and corporate events — designed by Kinga Nagiewicz.",
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-ivory font-body text-ink antialiased">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
