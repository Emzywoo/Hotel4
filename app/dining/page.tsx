import type { Metadata } from "next";
import { ArrowUpRight, Phone, Utensils } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { ServiceEnquiry } from "@/components/service-enquiry";
import { diningPhoto, hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Dining at Bonhill Blu",
  description: "Explore the Bonhill Blu restaurant concept and prepare a table enquiry for your preferred date, time and party size.",
};

export default function DiningPage() {
  return (
    <>
      <PageIntro label="Dining" title="A place" emphasis="at the table." description="A bright restaurant concept for Bonhill Blu. Ask reception about the current menu, opening hours and table availability." photo={diningPhoto} />
      <section className="shell section interior-section dining-details" aria-label="Restaurant information">
        <div>
          <p className="kicker"><Utensils size={16} aria-hidden="true" /> The restaurant</p>
          <h2>Come <em>hungry.</em></h2>
        </div>
        <div>
          <p>The public hotel directory lists a restaurant and pool bar. Call Bonhill Blu for today’s menu and service hours, or prepare an enquiry with the meal and time you have in mind.</p>
          <div className="service-actions">
            <a href="#request" className="button button-primary">Ask about a table <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href={hotel.telephone} className="text-link"><Phone size={16} aria-hidden="true" /> Call reception</a>
          </div>
        </div>
      </section>
      <ServiceEnquiry type="dining" />
    </>
  );
}
