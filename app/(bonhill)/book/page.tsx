import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking-flow";
import { PageIntro } from "@/components/page-intro";
import { getRoomConcept } from "@/lib/booking-demo";
import { isTestCheckoutConfigured } from "@/lib/paystack-demo";

export const metadata: Metadata = {
  title: "Booking demo",
  description: "Choose an illustrative Bonhill Blu room, set your dates and guests, then review a sample checkout and receipt.",
};

export default async function BookingPage({ searchParams }: PageProps<"/book">) {
  const { room } = await searchParams;
  const selection = getRoomConcept(typeof room === "string" ? room : undefined);

  return (
    <>
      <PageIntro label="Booking demo" title="Make it" emphasis="your stay." description="Choose rooms and dates, review your stay and try checkout. This walkthrough uses illustrative rates and creates no reservation or charge." />
      <BookingFlow key={selection.id} initialRoom={selection.id} hostedCheckout={isTestCheckoutConfigured()} />
    </>
  );
}
