"use client";

import { Check, Copy } from "lucide-react";
import { useState, type FormEvent } from "react";
import styles from "./page.module.css";

type CopyStatus = "idle" | "copied" | "manual";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "long", timeZone: "UTC" })
    .format(new Date(value + "T00:00:00Z"));
}

export function StayEnquiry() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<CopyStatus>("idle");
  const dateError = Boolean(arrival && departure && departure <= arrival);
  const ready = Boolean(arrival && departure && !dateError);
  const message = ready
    ? `Hello Lone Palm Hotel. Please could you confirm room availability and rates for ${guests} ${guests === "1" ? "guest" : "guests"} from ${formatDate(arrival)} to ${formatDate(departure)}?${notes.trim() ? "\n\n" + notes.trim() : ""}`
    : "";

  async function copyEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <form className={styles.form} onSubmit={copyEnquiry} onChange={() => setStatus("idle")}>
      <div className={styles.fields}>
        <label>Check-in <input type="date" required value={arrival} onChange={(event) => setArrival(event.target.value)} /></label>
        <label>Check-out <input type="date" required min={arrival || undefined} value={departure} onChange={(event) => setDeparture(event.target.value)} aria-invalid={dateError} aria-describedby={dateError ? "lone-palm-date-error" : undefined} /></label>
        <label>Guests
          <select value={guests} onChange={(event) => setGuests(event.target.value)}>
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
            <option value="6">6 guests</option>
          </select>
        </label>
      </div>
      {dateError && <p className={styles.error} id="lone-palm-date-error" role="alert">Choose a check-out date after check-in.</p>}
      <label>Anything reception should know? <textarea rows={2} maxLength={300} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Optional" /></label>
      <button type="submit" className={styles.formButton} disabled={dateError}>
        {status === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
        {status === "copied" ? "Copied" : "Copy enquiry"}
      </button>
      {status === "manual" && <label>Your enquiry <textarea readOnly value={message} rows={4} onFocus={(event) => event.target.select()} /></label>}
      <p className={styles.formHint} role="status">
        {status === "copied" ? "Paste the enquiry into your preferred messaging app." : status === "manual" ? "Select and copy the enquiry above." : "Demo form. Your details stay on this page."}
      </p>
    </form>
  );
}
