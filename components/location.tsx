import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { hotel } from "@/lib/hotel";

export function Location() {
  return (
    <section className="location section" id="location" aria-labelledby="location-heading">
      <div className="shell location-grid">
        <div className="location-copy" data-reveal>
          <p className="kicker" data-stagger><MapPin size={15} aria-hidden="true" /> Find us</p>
          <h2 id="location-heading" data-stagger>Off Ezenei<br /> <em>in Asaba.</em></h2>
          <address data-stagger>
            <strong>{hotel.name}</strong><br />
            {hotel.address}<br />
            {hotel.city}
          </address>
          <p className="location-note">Use the Google Maps pin and call to confirm the entrance.</p>
          <a className="contact-phone" href={hotel.telephone}><Phone size={16} aria-hidden="true" />{hotel.phone}</a>
          <div className="location-actions" data-stagger>
            <a href={hotel.directions} target="_blank" rel="noreferrer" className="button button-primary">Get directions <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href={hotel.listing} target="_blank" rel="noreferrer" className="text-link">Google listing <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="location-map">
          <iframe title="Google Maps showing Bonhill Blu Hotel in Asaba" src={hotel.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
