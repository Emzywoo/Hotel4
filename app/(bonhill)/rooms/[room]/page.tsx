import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Users } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { RoomCard } from "@/components/room-card";
import { formatNaira } from "@/lib/booking-demo";
import { bookingPath, findRoom, rooms } from "@/lib/hotel";

export function generateStaticParams() {
  return rooms.map(({ id }) => ({ room: id }));
}

export async function generateMetadata({ params }: PageProps<"/rooms/[room]">): Promise<Metadata> {
  const room = findRoom((await params).room);
  if (!room) notFound();
  return { title: room.name, description: room.description };
}

export default async function RoomPage({ params }: PageProps<"/rooms/[room]">) {
  const room = findRoom((await params).room);
  if (!room) notFound();
  const related = rooms.filter((item) => item.id !== room.id).slice(0, 2);

  return (
    <>
      <PageIntro label="Room concept" title={room.name} description={room.description} photo={{ src: room.image, alt: room.alt, title: room.name, category: "Rooms" }} />
      <section className="shell section interior-section room-detail-grid" aria-labelledby="room-detail-heading">
        <div>
          <p className="kicker">The room</p>
          <h2 id="room-detail-heading">A closer <em>look.</em></h2>
          <p className="room-detail-copy">{room.detail}</p>
          <ul className="room-features" aria-label="Concept details">
            {room.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
          </ul>
        </div>
        <aside className="room-book-card" aria-label="Book this room concept">
          <p className="kicker">Sample nightly rate</p>
          <p className="detail-rate">{formatNaira(room.demoNightlyKobo)}</p>
          <p className="room-occupancy"><Users size={18} aria-hidden="true" />Demo occupancy for up to {room.guests} guests</p>
          <p>Ask reception to confirm room categories, capacity and prices.</p>
          <Link className="button button-primary" href={bookingPath(room)}>Choose this room <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link className="text-link" href={`/contact?room=${room.id}#enquire`}>Make an enquiry <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </aside>
      </section>
      <section className="rooms section related-rooms" aria-labelledby="related-heading">
        <div className="shell">
          <div className="section-top">
            <h2 id="related-heading">Explore <em>more rooms.</em></h2>
            <Link href="/rooms" className="text-link">All rooms <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="room-grid">{related.map((item) => <RoomCard key={item.id} room={item} />)}</div>
        </div>
      </section>
    </>
  );
}
