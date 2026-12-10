"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight, CalendarDays, Check, Copy, Phone } from "lucide-react";
import { countNights, formatStayDate, hotelDate } from "@/lib/booking-demo";
import { hotel, rooms } from "@/lib/hotel";

export function Enquiry({ initialRoom }: { initialRoom: string }) {
  const [room, setRoom] = useState(initialRoom);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  function clearResult() {
    setDraft("");
    setError("");
    setCopyStatus("");
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (arrival < hotelDate() || countNights(arrival, departure) < 1) {
      setError("Choose a check-in date from today and a check-out date after check-in.");
      return;
    }
    const preferred = rooms.find((item) => item.id === room);
    const dates = [arrival, departure].map(formatStayDate);
    const preference = preferred ? ` I’m interested in a room similar to the ${preferred.name} concept if available.` : "";
    setError("");
    setCopyStatus("");
    setDraft(`Hello Bonhill Blu Hotel. Could you confirm room availability and rates for ${guests} ${guests === "1" ? "guest" : "guests"} from ${dates[0]} to ${dates[1]}?${preference} Thank you.`);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the message to copy it.");
    }
  }

  return (
    <section className="enquiry section" id="enquire" aria-labelledby="enquiry-heading">
      <div className="shell enquiry-grid">
        <div className="enquiry-copy" data-reveal>
          <p className="kicker" data-stagger><CalendarDays size={15} aria-hidden="true" /> Stay enquiries</p>
          <h2 id="enquiry-heading" data-stagger>Planning<br /> <em>a visit?</em></h2>
          <p data-stagger>Prepare a message with your dates and room preference, or call reception to discuss your stay.</p>
          <a className="contact-phone" href={hotel.telephone} data-stagger><Phone size={16} aria-hidden="true" />{hotel.phone}</a>
        </div>
        <div className="enquiry-panel">
          <h3>Your stay</h3>
          <p className="form-intro">This demo prepares a draft in your browser. Contact the hotel to confirm availability and rates.</p>
          <form onSubmit={review} onChange={clearResult}>
            <label>Room preference
              <select value={room} onChange={(event) => setRoom(event.target.value)}>
                <option value="">Any room</option>
                {rooms.map((item) => <option key={item.id} value={item.id}>{item.name} · concept</option>)}
              </select>
            </label>
            <div className="dates">
              <label>Check-in<input required type="date" value={arrival} onChange={(event) => setArrival(event.target.value)} /></label>
              <label>Check-out<input required type="date" value={departure} onChange={(event) => setDeparture(event.target.value)} /></label>
            </div>
            <label>Guests
              <select value={guests} onChange={(event) => setGuests(event.target.value)}>
                {[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}
              </select>
            </label>
            <div className="form-actions">
              <button type="button" className="text-link" onClick={() => { setArrival(hotelDate(7)); setDeparture(hotelDate(9)); clearResult(); }}>Use sample dates</button>
              <button type="submit" className="button button-primary">Prepare enquiry <ArrowUpRight size={17} aria-hidden="true" /></button>
            </div>
            {error && <p className="error" role="alert">{error}</p>}
          </form>
          {draft && <div className="draft">
            <p className="kicker" role="status">Enquiry draft ready</p>
            <p>{draft}</p>
            <button type="button" className="text-link" onClick={copy}>{copyStatus === "Copied" ? <Check size={17} /> : <Copy size={17} />} Copy draft</button>
            <span className="copy-status" role="status">{copyStatus}</span>
          </div>}
        </div>
      </div>
    </section>
  );
}
