"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSunset } from "@/lib/sun";

gsap.registerPlugin(ScrollTrigger);

/** A day at Ohana: five moments from coffee to bed; the sunset moment carries today's real sunset time. */
export default function Day() {
  const sun = useSunset();
  const [on, setOn] = useState(3);
  const [prev, setPrev] = useState(-1);
  const list = useRef<HTMLOListElement>(null);

  const MOMENTS = [
    { when: "Morning", what: "Coffee in the shared poolside kitchen", img: "existing-kitchen" },
    { when: "Late morning", what: "An 800 m walk to Pererenan Beach", img: "aerial-ocean" },
    { when: "Afternoon", what: "A swim, then work on lightning-fast WiFi", img: "exterior-and-pool" },
    { when: `Sunset, ${sun ? sun.time : "18:30"}`, what: "Drinks at the rooftop bar, facing the ocean", img: "hero-rooftop-sunset" },
    { when: "Night", what: "Air-conditioned sleep in a plush king bed", img: "superior-honeymoon-bed" },
  ];

  const pick = (k: number) => { if (k !== on) { setPrev(on); setOn(k); } };

  // the day passes as the section scrolls: the bar fills beside the moments
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".day-bar i", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list.current, start: "top 85%", end: "bottom 45%", scrub: 0.5 } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="stay" className="frame stay">
      <div className="swap-photo" data-clip>
        {MOMENTS.map((m, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={m.img} src={`/img/${m.img}.webp`} alt={m.what} className={k === on ? "on" : k === prev ? "prev" : ""} loading="lazy" />
        ))}
        <span className="tag">{MOMENTS[on].when}</span>
      </div>
      <div className="stay-copy">
        <h2 className="h2" data-reveal>Affordable, cozy luxury</h2>
        <p className="statement" data-reveal="0.06">
          Ohana means family, so we keep it small: eight rooms at the end of a peaceful lane. Here is a day with us.
        </p>
        <div className="day-wrap">
        <span className="day-bar" aria-hidden="true"><i /></span>
        <ol className="day" ref={list}>
          {MOMENTS.map((m, k) => (
            <li key={m.img} data-reveal={(0.08 + k * 0.03).toFixed(2)}>
              <button className={k === on ? "on" : ""} onMouseEnter={() => pick(k)} onFocus={() => pick(k)} onClick={() => pick(k)}>
                <span className="when">{m.when}</span>
                <span className="what">{m.what}</span>
              </button>
            </li>
          ))}
        </ol>
        </div>
        <div className="nums" data-reveal="0.2">
          <div><b data-count="8">8</b><span>rooms in total</span></div>
          <div><b data-count="24">24</b><span>guests at most</span></div>
          <div><b data-count="800" data-suffix=" m">800 m</b><span>to the beach</span></div>
        </div>
      </div>
    </section>
  );
}
