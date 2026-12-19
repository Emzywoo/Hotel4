import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import styles from "./page.module.css";

const directions = "https://www.google.com/maps/search/?api=1&query=Lone+Palm+Hotel+Asaba";
const listing = "https://hotels.ng/hotel/83594-lone-palm-hotel-delta";

export const metadata: Metadata = {
  title: "Lone Palm Hotel, Asaba | Independent website proposal",
  description: "A website concept from GLN Enterprise for Lone Palm Hotel in Asaba.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Lone Palm Hotel, Asaba",
    description: "An independent website proposal by GLN Enterprise.",
    type: "website",
    locale: "en_NG",
  },
};

export default function LonePalmDemo() {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#content">Skip to content</a>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#top">Lone Palm<span>Hotel · Asaba</span></a>
        <nav aria-label="Main navigation">
          <a href="#stay">Stay</a>
          <a href="#visit">Find us <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="content">
        <section className={styles.hero} id="top" aria-labelledby="title">
          <div className={styles.heroContent}>
            <p className={styles.kicker}>Asaba · Delta State</p>
            <h1 id="title">Lone<br />Palm<span className={styles.period}>.</span></h1>
            <a className={styles.jump} href="#stay">Explore the stay <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          <figure className={styles.photo}>
            <Image src="/demos/lone-palm/room-concept.webp" alt="Illustrative guest room with a bed and a warm, softly lit seating area" fill sizes="(max-width: 720px) 100vw, 58vw" preload />
            <figcaption>Illustrative room photograph</figcaption>
          </figure>
        </section>

        <section className={styles.stay} id="stay" aria-labelledby="stay-title">
          <p className={styles.kicker}>Accommodation</p>
          <h2 id="stay-title">Plan your stay.</h2>
          <div>
            <p>Travelling to Asaba? Contact reception for current room options, availability and rates.</p>
            <a className={styles.action} href="tel:+2348062488166"><Phone size={17} aria-hidden="true" /> Call the listed number</a>
          </div>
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
