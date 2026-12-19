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
  openGraph: {
    title: "Bonhill Blu Hotel, Asaba",
    siteName: "Bonhill Blu Hotel, Asaba",
    description: "Explore the rooms, dining and gathering experiences in this independent website proposal.",
    type: "website",
    locale: "en_NG",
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
