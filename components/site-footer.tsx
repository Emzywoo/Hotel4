import Link from "next/link";
import { hotel, navigation } from "@/lib/hotel";
import { Wordmark } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-row">
        <Wordmark />
        <p>{hotel.city}<br /><a href={hotel.telephone}>{hotel.phone}</a></p>
        <nav aria-label="Footer navigation">
          {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href="/about">About</Link>
          <Link href="/book">Booking demo</Link>
        </nav>
      </div>
      <div className="shell footer-bottom">
        <p>Unofficial website proposal by GLN Enterprise</p>
        <p>All imagery is illustrative</p>
      </div>
    </footer>
  );
}
