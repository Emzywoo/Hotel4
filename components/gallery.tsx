"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import type { GalleryPhoto, PhotoCategory } from "@/lib/hotel";

const categories: ("All" | PhotoCategory)[] = ["All", "Pool", "Rooms", "Dining", "Events"];

export function Gallery({ items, filterable = false }: { items: GalleryPhoto[]; filterable?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const visible = category === "All" ? items : items.filter((item) => item.category === category);
  const [active, setActive] = useState<number | null>(null);
  const photo = active === null ? null : visible[active];

  function change(direction: number) {
    setActive((current) => current === null ? null : (current + direction + visible.length) % visible.length);
  }

  return (
    <section className="gallery section" id="gallery" aria-labelledby="gallery-heading">
      <div className="shell">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker" data-stagger>The gallery</p>
            <h2 id="gallery-heading" data-stagger>A closer <em>look.</em></h2>
          </div>
          {filterable
            ? <p className="section-note" data-stagger>Illustrative concept photography</p>
            : <Link href="/gallery" className="text-link gallery-link" data-stagger>View full gallery <ArrowUpRight size={17} aria-hidden="true" /></Link>}
        </div>
        {filterable && (
          <div className="collection-bar gallery-collection-bar">
            <div className="filter-list" aria-label="Filter images" role="group">
              {categories.map((item) => (
                <button key={item} type="button" className="filter-button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
            <p className="section-note" aria-live="polite">{visible.length} {visible.length === 1 ? "image" : "images"}</p>
          </div>
        )}
        <div className={`gallery-grid${filterable ? " gallery-grid-collection" : ""}`}>
          {visible.map((item, index) => (
            <button key={item.src} type="button" className="gallery-tile" aria-haspopup="dialog" aria-label={`Enlarge ${item.title}`} onClick={(event) => {
              trigger.current = event.currentTarget;
              setActive(index);
              dialog.current?.showModal();
            }}>
              <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1024px) 46vw, 34vw" />
              <span className="gallery-label">{item.title}<Expand size={17} aria-hidden="true" /></span>
            </button>
          ))}
        </div>
        <dialog ref={dialog} className="lightbox" aria-labelledby="gallery-dialog-title" onClose={() => { setActive(null); trigger.current?.focus(); }} onClick={(event) => {
          if (event.currentTarget === event.target) dialog.current?.close();
        }} onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            change(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
          <div className="lightbox-inner">
            <div className="lightbox-bar">
              <p id="gallery-dialog-title" className="kicker">Bonhill Blu concept gallery</p>
              <button type="button" className="icon-button" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X size={22} /></button>
            </div>
            {photo && <div className="lightbox-photo"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 960px) 94vw, 940px" /></div>}
            <div className="lightbox-bar">
              <p aria-live="polite">{photo && active !== null ? `${active + 1} / ${visible.length} · ${photo.title}` : ""}</p>
              <div className="lightbox-arrows">
                <button type="button" className="icon-button" aria-label="Previous gallery photo" onClick={() => change(-1)}><ArrowLeft size={20} /></button>
                <button type="button" className="icon-button" aria-label="Next gallery photo" onClick={() => change(1)}><ArrowRight size={20} /></button>
              </div>
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
