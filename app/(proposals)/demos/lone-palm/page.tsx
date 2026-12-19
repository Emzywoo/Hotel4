import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import styles from "./page.module.css";
import { StayEnquiry } from "./stay-enquiry";

const origin = "https://hotel4-qwma.vercel.app";
const demoUrl = origin + "/demos/lone-palm";
const shareImage = origin + "/demos/lone-palm/share.jpg";
const directions = "https://www.google.com/maps/search/?api=1&query=Lone+Palm+Hotel+Asaba";
const listing = "https://hotels.ng/hotel/83594-lone-palm-hotel-delta";

export const metadata: Metadata = {
  title: "Lone Palm Hotel, Asaba | Independent website proposal",
  description: "A website concept from GLN Enterprise for Lone Palm Hotel in Asaba.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Lone Palm Hotel, Asaba",
    description: "An independent website proposal by GLN Enterprise.",
    url: demoUrl,
    images: [{ url: shareImage, width: 1200, height: 630, alt: "Lone Palm Hotel, Asaba. Independent website proposal." }],
    type: "website",
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export default function LonePalmDemo() {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#content">Skip to content</a>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#top">Lone Palm<span>Hotel · Asaba</span></a>
        <nav aria-label="Main navigation">
          <a href="#stay">Enquire</a>
          <a href="#visit">Find us <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="content" tabIndex={-1}>
        <section className={styles.hero} id="top" aria-labelledby="title">
          <div className={styles.heroContent}>
            <p className={styles.kicker}>Asaba · Delta State</p>
            <h1 id="title">Lone<br />Palm<span className={styles.period}>.</span></h1>
            <a className={styles.jump} href="#stay">Plan a stay <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          <figure className={styles.photo}>
            <Image src="/demos/lone-palm/room-concept.webp" alt="Illustrative guest room with a bed and a warm, softly lit seating area" fill sizes="(max-width: 720px) 100vw, 58vw" preload />
            <figcaption>Illustrative room photograph</figcaption>
          </figure>
        </section>

        <section className={styles.stay} id="stay" aria-labelledby="stay-title">
          <div className={styles.stayIntro}>
            <p className={styles.kicker}>Room enquiries</p>
            <h2 id="stay-title">Plan your stay.</h2>
            <p>Share your travel dates with reception to ask about available rooms and current rates.</p>
            <a className={styles.action} href="tel:+2348062488166"><Phone size={17} aria-hidden="true" /> 0806 248 8166</a>
          </div>
          <StayEnquiry />
        </section>

        <section className={styles.visit} id="visit" aria-labelledby="visit-title">
          <div>
            <p className={styles.kicker}>Getting here</p>
            <h2 id="visit-title">Find Lone Palm.</h2>
          </div>
          <div>
            <p><MapPin size={20} aria-hidden="true" /> 45 Ezenie Avenue, Asaba, Delta State</p>
            <a className={styles.action} href={directions}>Open Google Maps <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Independent website proposal by GLN Enterprise</p>
        <a href={listing}>Property listing <ArrowUpRight size={14} aria-hidden="true" /></a>
      </footer>
    </div>
  );
}
