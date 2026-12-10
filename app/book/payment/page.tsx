import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { formatNaira } from "@/lib/booking-demo";
import { isTestCheckoutConfigured, quoteFromReference, verifyTestCheckout } from "@/lib/paystack-demo";

export const metadata: Metadata = { title: "Test payment result" };

export default async function PaymentPage({ searchParams }: PageProps<"/book/payment">) {
  const { reference, trxref } = await searchParams;
  const id = typeof reference === "string" ? reference : typeof trxref === "string" ? trxref : "";
  const quote = quoteFromReference(id);
  const canVerify = isTestCheckoutConfigured() && Boolean(quote);
  const verified = canVerify && await verifyTestCheckout(id).catch(() => false);

  return (
    <>
      <PageIntro
        label="Paystack test checkout"
        title="Payment"
        emphasis={verified ? "verified." : "unverified."}
        description={verified
          ? "Paystack confirmed the test transaction. No money moved and no room was reserved."
          : "A successful test transaction has yet to be verified."}
      />
      <section className="shell section" aria-label="Test payment result">
        <div className="booking-panel booking-return">
          {verified && quote && (
            <>
              <div className="booking-payment-note">
                <ShieldCheck size={24} strokeWidth={1.45} aria-hidden="true" />
                <strong>Test payment complete</strong>
              </div>
              <dl className="booking-review">
                <div><dt>Test reference</dt><dd>{id}</dd></div>
                <div><dt>{quote.room.name} · {quote.roomCount} {quote.roomCount === 1 ? "room" : "rooms"} · {quote.nights} {quote.nights === 1 ? "night" : "nights"}</dt><dd>{formatNaira(quote.total)}</dd></div>
                <div><dt>Amount charged</dt><dd>₦0</dd></div>
              </dl>
            </>
          )}
          <div className="booking-actions">
            {!verified && canVerify && (
              <form action="/book/payment">
                <input type="hidden" name="reference" value={id} />
                <button type="submit" className="text-link">Check again</button>
              </form>
            )}
            <Link href="/book" className="button button-primary">Back to booking demo <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
