import type { Metadata } from "next";
import "@fontsource/young-serif/latin-400.css";
import "@fontsource-variable/manrope";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
import "./booking.css";

const siteUrl = "https://hotel4-qwma.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Bonhill Blu Hotel, Asaba | Independent Website Proposal", template: "%s | Bonhill Blu Hotel" },
  description: "An independent website proposal for Bonhill Blu Hotel in Asaba. Explore room concepts, dining and event enquiries, and a sample checkout.",
  robots: { index: false, follow: false },
  icons: { icon: { url: "/icon.svg?icon.0c9b3_niktp1f.svg", type: "image/svg+xml", sizes: "any" } },
  openGraph: {
    title: "Bonhill Blu Hotel, Asaba",
    siteName: "Bonhill Blu Hotel, Asaba",
    description: "Explore the rooms, dining and gathering experiences in this independent website proposal.",
    type: "website",
    locale: "en_NG",
    images: [{
      url: "/opengraph-image.jpg?opengraph-image.2g3mv7u251n_v.jpg",
      type: "image/jpeg",
      width: 1200,
      height: 630,
      alt: "Bonhill Blu Hotel, Asaba. Independent website proposal with an illustrative blue pool and courtyard.",
    }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
