import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { hotel, poolPhoto } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "About Bonhill Blu",
  description: "Explore the independent website proposal for Bonhill Blu Hotel in the Ezenei area of Asaba.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro label="About Bonhill Blu" title="A brighter" emphasis="side of Asaba." description="An independent website proposal for Bonhill Blu Hotel, off Ezenei Avenue in Asaba." photo={poolPhoto} />
      <section className="shell section interior-section room-detail-grid">
        <div>
          <p className="kicker">The proposal</p>
          <h2>Stay. Dine.<br /><em>Gather.</em></h2>
        </div>
        <div className="about-copy">
          <p>The hotel’s directory listing describes a restaurant, pool and small event centre. This concept brings those experiences together in one place while keeping each enquiry short and easy to use on a phone.</p>
          <p>All hosted images are illustrative. Use the property’s Maps listing to see published property photographs and call reception to confirm current details.</p>
          <Link className="text-link" href="/contact">Find and contact Bonhill Blu <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <a className="text-link" href={hotel.listing} target="_blank" rel="noreferrer">See property photos on Maps <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  );
}
