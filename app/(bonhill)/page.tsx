import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { RoomCard } from "@/components/room-card";
import { ScrollEffects } from "@/components/scroll-effects";
import { diningPhoto, gallery, hotel, poolPhoto, rooms, venuePhoto } from "@/lib/hotel";

const experiences = [
  { title: "Stay", description: "Find a room", href: "/rooms", photo: gallery[2] },
  { title: "Dine", description: "Ask about a table", href: "/dining", photo: diningPhoto },
  { title: "Gather", description: "Plan a small event", href: "/events", photo: venuePhoto },
];

export default function Home() {
  return (
    <>
      <section className="blu-hero" aria-labelledby="hero-heading">
        <div className="shell">
          <div className="blu-hero-copy">
            <p className="kicker"><span aria-hidden="true" /> Ezenei · Asaba <span aria-hidden="true" /></p>
            <h1 id="hero-heading">A little more <em>blue.</em></h1>
            <p>Stay awhile. Share a meal. Bring your people together in Asaba.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/rooms">Explore rooms <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link className="button button-outline" href="/dining">Discover dining <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="blu-hero-figure">
            <div className="blu-hero-photo">
              <Image src={poolPhoto.src} alt={poolPhoto.alt} fill preload quality={85} sizes="(max-width: 760px) 92vw, 90vw" />
              <span className="blu-photo-caption">Illustrative pool concept</span>
            </div>
          </figure>
          <div className="arrival-strip">
            <a href={hotel.directions} target="_blank" rel="noreferrer"><MapPin size={17} aria-hidden="true" />{hotel.address}<ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={hotel.telephone}><Phone size={16} aria-hidden="true" />{hotel.phone}</a>
            <p>Independent website proposal</p>
          </div>
        </div>
      </section>

      <ScrollEffects>
        <section className="experience-section section" aria-labelledby="experience-heading">
          <div className="shell">
            <div className="section-top" data-reveal>
              <div>
                <p className="kicker" data-stagger>Explore Bonhill Blu</p>
                <h2 id="experience-heading" data-stagger>Make a day <em>of it.</em></h2>
              </div>
              <p className="section-note" data-stagger>From an overnight stay to dinner or a small gathering, choose how you’d like to visit.</p>
            </div>
            <div className="experience-grid">
              {experiences.map(({ title, description, href, photo }) => (
                <Link href={href} key={href} className="experience-card">
                  <div className="experience-image">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 620px) 93vw, 30vw" />
                  </div>
                  <div className="experience-card-body"><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={19} aria-hidden="true" /></div>
                </Link>
              ))}
            </div>
            <p className="image-disclosure">Illustrative concept photography</p>
          </div>
        </section>

        <section className="blu-rooms section" aria-labelledby="rooms-heading">
          <div className="shell">
            <div className="section-top" data-reveal>
              <div><p className="kicker" data-stagger>Featured rooms</p><h2 id="rooms-heading" data-stagger>Easy <em>stays.</em></h2></div>
              <Link href="/rooms" className="text-link" data-stagger>See all rooms <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="room-grid">{[rooms[0], rooms[2]].map((room) => <RoomCard key={room.id} room={room} />)}</div>
          </div>
        </section>

        <section className="dining-feature section" aria-labelledby="dining-feature-heading">
          <div className="shell dining-feature-grid">
            <figure className="feature-figure">
              <div className="feature-photo"><div data-parallax><Image src={diningPhoto.src} alt={diningPhoto.alt} fill sizes="(max-width: 760px) 90vw, 50vw" /></div></div>
              <figcaption>Illustrative dining concept</figcaption>
            </figure>
            <div data-reveal>
              <p className="kicker" data-stagger>Dining at Bonhill Blu</p>
              <h2 id="dining-feature-heading" data-stagger>There’s room<br /> <em>at the table.</em></h2>
              <p className="dining-feature-copy" data-stagger>Choose a meal, time and party size, then prepare a table enquiry for reception.</p>
              <Link href="/dining#request" className="button button-primary" data-stagger>Make a table enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
        <Gallery items={[poolPhoto, diningPhoto, gallery[2], venuePhoto]} />
      </ScrollEffects>
    </>
  );
}
