"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy, Phone } from "lucide-react";
import { formatStayDate, hotelDate } from "@/lib/booking-demo";
import { hotel } from "@/lib/hotel";

const services = {
  dining: {
    label: "Table enquiries",
    heading: "Make time",
    emphasis: "for a meal.",
    description: "Share your preferred meal, date and party size. Reception can confirm table availability, opening hours and the current menu.",
    choices: ["Breakfast", "Lunch", "Dinner", "Other"],
    choiceLabel: "Preferred meal",
    countLabel: "Party size",
    sampleCount: "4",
    sampleTime: "19:00",
    sampleChoice: "Dinner",
    placeholder: "Seating requests or anything the restaurant should know",
    action: "Prepare table enquiry",
    request: "Could you confirm table availability and share the current menu?",
  },
  events: {
    label: "Small gatherings",
    heading: "Set a date",
    emphasis: "to get together.",
    description: "Tell reception about your gathering. They can confirm event space, capacity, catering options and a price.",
    choices: ["Private celebration", "Family gathering", "Small meeting", "Other"],
    choiceLabel: "Type of gathering",
    countLabel: "Estimated guests",
    sampleCount: "24",
    sampleTime: "15:00",
    sampleChoice: "Family gathering",
    placeholder: "Preferred setup, catering or special requests",
    action: "Prepare event enquiry",
    request: "Could you confirm event space availability and send an estimate for this gathering?",
  },
} as const;

export function ServiceEnquiry({ type }: { type: keyof typeof services }) {
  const service = services[type];
  const [selection, setSelection] = useState<string>(service.choices[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [count, setCount] = useState("");
  const [notes, setNotes] = useState("");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  function clear() {
    setDraft("");
    setError("");
    setCopyStatus("");
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dateLabel = formatStayDate(date);
    if (date < hotelDate() || dateLabel === "Choose a date") {
      setError("Choose a date from today onwards.");
      return;
    }
    const guests = Number(count);
    if (!Number.isSafeInteger(guests) || guests < 1 || !/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(time)) {
      setError("Enter a valid time and guest count.");
      return;
    }
    const lines = [
      `Hello ${hotel.name}. ${service.request}`,
      `${service.choiceLabel}: ${selection}`,
      `Preferred date and time: ${dateLabel}, ${time} (WAT)`,
      `${service.countLabel}: ${guests}`,
      ...(notes.trim() ? [`Additional details: ${notes.trim()}`] : []),
      "Thank you.",
    ];
    setError("");
    setCopyStatus("");
    setDraft(lines.join("\n"));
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
    <section className="service-enquiry section" id="request" aria-labelledby="service-heading">
      <div className="shell service-grid">
        <div className="service-copy">
          <p className="kicker">{service.label}</p>
          <h2 id="service-heading">{service.heading} <em>{service.emphasis}</em></h2>
          <p>{service.description}</p>
          <a href={hotel.telephone} className="contact-phone"><Phone size={17} aria-hidden="true" />{hotel.phone}</a>
        </div>
        <div className="enquiry-panel">
          <h3>{type === "dining" ? "Ask about a table" : "Ask about a gathering"}</h3>
          <p className="form-intro">Prepare a copyable message in your browser. Reception confirms all requests.</p>
          <form onSubmit={prepare} onChange={clear}>
            <fieldset className="service-fieldset">
              <legend>{service.choiceLabel}</legend>
              <div className="service-choices">
                {service.choices.map((choice) => (
                  <label className="service-choice" key={choice}>
                    <input type="radio" name="service-choice" value={choice} checked={selection === choice} onChange={() => setSelection(choice)} />
                    <span>{choice}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="dates">
              <label>Preferred date<input type="date" required value={date} onChange={(event) => setDate(event.target.value)} /></label>
              <label>Preferred time<input type="time" required value={time} onChange={(event) => setTime(event.target.value)} /></label>
            </div>
            <label>{service.countLabel}<input type="number" required min="1" step="1" value={count} onChange={(event) => setCount(event.target.value)} /></label>
            <label><span>Other details <small>(optional)</small></span><textarea rows={3} value={notes} maxLength={400} placeholder={service.placeholder} onChange={(event) => setNotes(event.target.value)} /></label>
            <div className="form-actions">
              <button type="button" className="text-link" onClick={() => { setDate(hotelDate(7)); setTime(service.sampleTime); setCount(service.sampleCount); setSelection(service.sampleChoice); clear(); }}>Use sample details</button>
              <button type="submit" className="button button-primary">{service.action} <ArrowUpRight size={17} aria-hidden="true" /></button>
            </div>
            {error && <p className="error" role="alert">{error}</p>}
          </form>
          {draft && <div className="draft">
            <p className="kicker" role="status">Enquiry draft ready</p>
            <p className="draft-message">{draft}</p>
            <button type="button" className="text-link" onClick={copy}>{copyStatus === "Copied" ? <Check size={17} /> : <Copy size={17} />} Copy enquiry</button>
            <span className="copy-status" role="status">{copyStatus}</span>
          </div>}
        </div>
      </div>
    </section>
  );
}
