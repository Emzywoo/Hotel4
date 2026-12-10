import { randomUUID } from "node:crypto";
import { countNights, demoQuote, hotelDate, isPaymentMethod, validGuestCount } from "./booking-demo";

const demoEmail = "bonhill-demo@example.com";
const referencePattern = /^bonhill-demo-([a-z]+)-([1-9][0-9]{0,6})-([1-4])-[a-f0-9]{32}$/;

function testCheckoutConfig() {
  const secret = process.env.PAYSTACK_TEST_SECRET_KEY?.trim();
  const origin = process.env.BOOKING_DEMO_ORIGIN || (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`);
  if (!secret?.startsWith("sk_test_") || !origin) return null;

  try {
    const url = new URL(origin);
    const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
    if ((!local && url.protocol !== "https:") || url.username || url.password) return null;
    return { secret, origin: url.origin };
  } catch {
    return null;
  }
}

export function isTestCheckoutConfigured() {
  return Boolean(testCheckoutConfig());
}

export function quoteFromReference(reference: string) {
  const match = referencePattern.exec(reference);
  return match ? demoQuote(match[1], Number(match[2]), Number(match[3])) : null;
}

async function paystackRequest<T>(path: string, secret: string, init: RequestInit = {}) {
  const response = await fetch(`https://api.paystack.co/transaction/${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  const payload = await response.json() as { status: boolean; data?: T };
  if (!response.ok || payload.status !== true || !payload.data) throw new Error("Paystack test request failed.");
  return payload.data;
}

export async function initializeTestCheckout(origin: string | null, input: unknown) {
  const config = testCheckoutConfig();
  if (!config || origin !== config.origin) return null;

  if (typeof input !== "object" || input === null) return { status: 400 } as const;
  const { room, arrival, departure, roomCount, guests, method } = input as Record<string, unknown>;
  if (typeof room !== "string" || typeof arrival !== "string" || typeof departure !== "string" || typeof roomCount !== "number" || !isPaymentMethod(method) || arrival < hotelDate()) {
    return { status: 400 } as const;
  }

  const quote = demoQuote(room, countNights(arrival, departure), roomCount);
  if (!quote || !validGuestCount(guests, quote.room.guests * quote.roomCount)) return { status: 400 } as const;

  const reference = `bonhill-demo-${quote.room.id}-${quote.nights}-${quote.roomCount}-${randomUUID().replace(/-/g, "")}`;
  const data = await paystackRequest<{ authorization_url: string; reference: string }>("initialize", config.secret, {
    method: "POST",
    body: JSON.stringify({
      email: demoEmail,
      amount: quote.total,
      channels: [method],
      currency: "NGN",
      reference,
      callback_url: `${config.origin}/book/payment`,
    }),
  });

  const checkout = new URL(data.authorization_url);
  if (checkout.origin !== "https://checkout.paystack.com" || data.reference !== reference || checkout.username || checkout.password) {
    throw new Error("Unexpected Paystack test checkout.");
  }
  return { status: 200, url: checkout.href } as const;
}

export async function verifyTestCheckout(reference: string) {
  const config = testCheckoutConfig();
  const quote = quoteFromReference(reference);
  if (!config || !quote) return false;

  const data = await paystackRequest<{
    domain: string;
    status: string;
    reference: string;
    amount: number;
    currency: string;
    customer?: { email?: string };
  }>(`verify/${reference}`, config.secret);

  return data.domain === "test"
    && data.status === "success"
    && data.reference === reference
    && data.amount === quote.total
    && data.currency === "NGN"
    && data.customer?.email === demoEmail;
}
