"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TILES } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

/** Four tall tiles that flip in 3D, one after another, as the section scrolls through; hover or tap flips one back. */
export default function Tiles() {
  const ref = useRef<HTMLDivElement>(null);
  const turned = useRef<number[]>(TILES.map(() => 0));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const inners = gsap.utils.toArray<HTMLElement>(".tile-in");
      gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 30%", scrub: 0.6 },
      }).to(inners, { rotateY: 180, ease: "power1.inOut", stagger: 0.25, duration: 1 });
    }, ref);
    return () => ctx.revert();
  }, []);

  const flip = (k: number, el: HTMLElement) => {
    const inner = el.querySelector<HTMLElement>(".tile-in");
    if (!inner) return;
    turned.current[k] += 180;
    gsap.to(inner, { rotateY: `+=180`, duration: 0.9, ease: "expo.out", overwrite: "auto" });
  };

  return (
    <div className="tiles" ref={ref}>
      {TILES.map((t, k) => (
        <button key={t.front} className="tile" onClick={(e) => flip(k, e.currentTarget)} aria-label={`${t.fcap} and ${t.bcap}`} data-clip>
          <div className="tile-in">
            <div className="side front">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/${t.front}.webp`} alt={t.fcap} loading="lazy" />
              <span className="cap">{t.fcap}</span>
            </div>
            <div className="side back">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/${t.back}.webp`} alt={t.bcap} loading="lazy" />
              <span className="cap">{t.bcap}</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
