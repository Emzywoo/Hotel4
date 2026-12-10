"use client";

import { useState } from "react";
import { rooms } from "@/lib/hotel";
import { RoomCard } from "./room-card";

const filters = [
  { label: "All rooms", minGuests: 0 },
  { label: "For three", minGuests: 3 },
  { label: "For four", minGuests: 4 },
] as const;

export function RoomCollection() {
  const [minGuests, setMinGuests] = useState<number>(0);
  const visible = rooms.filter((room) => room.guests >= minGuests);

  return (
    <div>
      <div className="collection-bar">
        <div className="filter-list" aria-label="Filter by guest count" role="group">
          {filters.map((filter) => (
            <button type="button" className="filter-button" key={filter.label} onClick={() => setMinGuests(filter.minGuests)} aria-pressed={minGuests === filter.minGuests}>{filter.label}</button>
          ))}
        </div>
        <p className="section-note" aria-live="polite">{visible.length} {visible.length === 1 ? "room concept" : "room concepts"}</p>
      </div>
      <div className="room-grid">
        {visible.map((room) => <RoomCard key={room.id} room={room} />)}
      </div>
    </div>
  );
}
