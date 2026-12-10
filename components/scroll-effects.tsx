"use client";

import { useLayoutEffect, useRef } from "react";

export function ScrollEffects({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let disposed = false;
    let media: ReturnType<typeof import("gsap").gsap.matchMedia> | undefined;

    async function setup() {
      const [module, register] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed || !root.current) return;
      const { gsap } = module;
      gsap.registerPlugin(register.ScrollTrigger);
      const scope = root.current;
      media = gsap.matchMedia(scope);
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]", scope).forEach((target) => {
          if (target.getBoundingClientRect().top < window.innerHeight * 0.72) return;
          const group = target.querySelectorAll("[data-stagger]");
          gsap.from(group.length ? group : target, {
            y: 24,
            stagger: 0.12,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: target, start: "top 92%", once: true },
          });
        });
      });
      media.add("(min-width: 850px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((target) => {
          gsap.fromTo(target, { yPercent: -5 }, {
            yPercent: 5,
            ease: "none",
            scrollTrigger: { trigger: target.parentElement, start: "top bottom", end: "bottom top", scrub: 0.55 },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-mask]", scope).forEach((target) => {
          if (target.getBoundingClientRect().top < window.innerHeight * 0.72) return;
          gsap.from(target, {
            clipPath: "inset(8% 4% 8% 4%)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: target, start: "top 89%", once: true },
          });
        });
      });
    }

    void setup().catch(() => media?.revert());
    return () => {
      disposed = true;
      media?.revert();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
