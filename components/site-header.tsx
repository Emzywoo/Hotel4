"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Waves, X } from "lucide-react";
import { navigation } from "@/lib/hotel";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark">
      <span className="wordmark-icon"><Waves size={23} strokeWidth={1.65} aria-hidden="true" /></span>
      <span className="wordmark-name">Bonhill Blu<span>Hotel · Asaba</span></span>
    </Link>
  );
}

export function SiteHeader() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };
  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`);

  return (
    <header className="site-header" id="top">
      <div className="shell header-row">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}</Link>)}
        </nav>
        <Link className="button header-book" href="/book">Book a stay <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
          if (event.key === "Escape") {
            close();
            menu.current?.querySelector("summary")?.focus();
          }
        }}>
          <summary><Menu className="menu-open" size={22} aria-hidden="true" /><X className="menu-close" size={22} aria-hidden="true" /><span className="sr-only">Menu</span></summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <Link key={item.href} href={item.href} onClick={close} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}</Link>)}
            <Link href="/about" onClick={close}>About Bonhill Blu</Link>
            <Link href="/book" onClick={close}>Booking demo <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
