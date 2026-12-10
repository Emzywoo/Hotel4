import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";

export default function NotFound() {
  return (
    <>
      <PageIntro label="Page unavailable" title="Find your" emphasis="way back." description="Explore the room collection or return to the Bonhill Blu Hotel homepage." />
      <div className="shell section interior-section location-actions">
        <Link href="/" className="button button-primary">Back to home <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <Link href="/rooms" className="text-link">View rooms <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </>
  );
}
