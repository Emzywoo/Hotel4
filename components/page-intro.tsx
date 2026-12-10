import Image from "next/image";
import type { GalleryPhoto } from "@/lib/hotel";

export function PageIntro({ label, title, emphasis, description, photo }: {
  label: string;
  title: string;
  emphasis?: string;
  description: string;
  photo?: GalleryPhoto;
}) {
  return (
    <section className="page-intro">
      <div className={`shell page-intro-shell${photo ? " page-intro-with-photo" : ""}`}>
        <div>
          <p className="kicker hero-kicker"><span aria-hidden="true" />{label}</p>
          <h1>{title}{emphasis && <> <em>{emphasis}</em></>}</h1>
          <p className="page-intro-description">{description}</p>
        </div>
        {photo && (
          <figure className="page-intro-figure">
            <div className="page-intro-photo"><Image src={photo.src} alt={photo.alt} fill preload sizes="(max-width: 760px) 90vw, 44vw" /></div>
            <figcaption>Illustrative concept</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
