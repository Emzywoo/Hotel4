import { findRoom, rooms } from "./hotel";

export const demoRoomCounts = [1, 2, 3, 4] as const;

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

const dateLabel = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export const paymentMethods = {
  card: { label: "Debit or credit card", detail: "Visa, Mastercard or Verve" },
  bank_transfer: { label: "Bank transfer", detail: "Transfer from your Nigerian bank app" },
} as const;

export type PaymentMethod = keyof typeof paymentMethods;

export function isPaymentMethod(value: unknown): value is PaymentMethod {
  return value === "card" || value === "bank_transfer";
}

export function formatNaira(kobo: number) {
  return naira.format(kobo / 100);
}

export function getRoomConcept(id: string | undefined) {
  return findRoom(id) ?? rooms[0];
}

export function hotelDate(daysAhead = 0) {
  // Asaba uses West Africa Time (UTC+01:00) year-round.
  return new Date(Date.now() + (1 + 24 * daysAhead) * 3_600_000).toISOString().slice(0, 10);
}

function stayTime(value: string) {
  if (!datePattern.test(value)) return null;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time : null;
}

export function formatStayDate(date: string) {
  const time = stayTime(date);
  return time === null ? "Choose a date" : dateLabel.format(time);
}

export function countNights(arrival: string, departure: string) {
  const start = stayTime(arrival);
  const end = stayTime(departure);
  return start !== null && end !== null && end > start ? (end - start) / 86_400_000 : 0;
}

export function demoQuote(roomId: string, nights: number, roomCount: number) {
  const room = findRoom(roomId);
  if (!room || !Number.isSafeInteger(nights) || nights < 1 || !demoRoomCounts.some((count) => count === roomCount)) return null;
  const total = room.demoNightlyKobo * nights * roomCount;
  return Number.isSafeInteger(total) ? { room, nights, roomCount, total } : null;
}

export function validGuestCount(guests: unknown, capacity: number): guests is number {
  return typeof guests === "number" && Number.isSafeInteger(guests) && guests >= 1 && guests <= capacity;
}
