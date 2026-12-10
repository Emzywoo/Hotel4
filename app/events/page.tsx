import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { ServiceEnquiry } from "@/components/service-enquiry";
import { venuePhoto } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Gatherings at Bonhill Blu",
  description: "Explore an event concept for Bonhill Blu and prepare an enquiry for a small gathering in Asaba.",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro label="Gatherings" title="A reason" emphasis="to get together." description="Plan a small celebration or group gathering. Bonhill Blu’s public listing advertises a small event centre." photo={venuePhoto} />
      <div className="shell section interior-section dining-details">
        <h2>Make it <em>yours.</em></h2>
        <div>
          <p>Share the occasion, your preferred date and the size of your group. Ask reception to confirm how the space can be arranged and whether food service is available for your gathering.</p>
          <a href="#request" className="text-link service-text-link">Prepare an event enquiry <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <ServiceEnquiry type="events" />
    </>
  );
}
