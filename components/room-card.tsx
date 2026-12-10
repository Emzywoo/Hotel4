import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatNaira } from "@/lib/booking-demo";
import { roomPath, type Room } from "@/lib/hotel";

export function RoomCard({ room }: { room: Room }) {
  return (
    <article className="room-card">
      <Link href={roomPath(room)} className="room-photo" aria-label={`View ${room.name}. Illustrative room concept.`} data-mask>
        <Image src={room.image} alt={room.alt} fill sizes="(max-width: 700px) 92vw, 44vw" />
        <span>Illustrative room concept</span>
      </Link>
      <div className="room-body">
        <div>
          <h3>{room.name}</h3>
          <p>{room.description}</p>
          <p className="room-rate">{formatNaira(room.demoNightlyKobo)} <span>/ night · demo rate</span></p>
        </div>
        <Link className="text-link" href={roomPath(room)} aria-label={`Room details for ${room.name}`}>Room details <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
