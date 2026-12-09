"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HERO, WA } from "@/lib/data";
import { useSunset } from "@/lib/sun";
import { NavLink } from "./Header";

/** The name is the window: OHANA set full width with the photographs sliding inside its letters, and continuing in the band below. */
export default function Hero() {
  const [i, setIdx] = useState(0);
  const [prev, setPrev] = useState(-1);
  const setI = (n: number) => { if (n !== i) { setPrev(i); setIdx(n); } };
  const root = useRef<HTMLElement>(null);
  const name = useRef<HTMLDivElement>(null);
  const sun = useSunset();

  useEffect(() => {
    const id = setTimeout(() => { setPrev(i); setIdx((i + 1) % HERO.length); }, 6000);
    return () => clearTimeout(id);
  }, [i]);

  // fit the word to the content width
  useEffect(() => {
    const el = name.current;
    if (!el) return;
    const fit = () => {
      const probe = el.querySelector<HTMLElement>(".probe");
      if (!probe) return;
      el.style.fontSize = "100px";
      const w = probe.getBoundingClientRect().width;
      el.style.fontSize = `${(el.clientWidth / w) * 100 * 0.995}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".name .word", { yPercent: 70, duration: 1.5, ease: "expo.out" });
      gsap.from(".hero-row > *", { y: 24, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.45 });
      gsap.from(".hero-band", { clipPath: "inset(0 0 0 100%)", duration: 1.6, ease: "expo.inOut", delay: 0.2, clearProps: "clipPath" });
      gsap.to(".hero-band .hero-media", { scale: 1.12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  // the photo inside the letters follows the pointer
  const pan = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !name.current) return;
    const r = name.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    gsap.to(name.current, { "--px": `${30 + x * 0.4}%`, "--py": `${30 + y * 0.4}%`, duration: 1.2, ease: "expo.out" });
  };

  return (
    <section id="home" className="frame hero" ref={root}>
      <h1 className="sr-only">Ohana Retreat Bali: refresh, rejuvenate, retreat</h1>
      <div className="name" ref={name} onPointerMove={pan} aria-hidden="true">
        <div className="word">
          <span className="probe">OHANA</span>
          {HERO.map((h, k) => (
            <span key={h.src} className={`layer ${k === i ? "on" : ""}`} style={{ backgroundImage: `url(${h.src})` }}>OHANA</span>
          ))}
        </div>
      </div>

      <div className="hero-row">
        <p className="motto">Refresh, rejuvenate, retreat.</p>
        <div className="facts">
          <span>8 rooms, 24 guests at most</span>
          <span>800 m to Pererenan Beach, Canggu</span>
        </div>
        <p className="sunset" aria-live="polite">
          Sunset from our rooftop <b>{sun ? sun.when : "around 18:30"}</b>{sun ? `, ${sun.left}.` : "."}
        </p>
        <div className="hero-cta">
          <a className="btn dark" href={WA} target="_blank" rel="noopener noreferrer">Check availability <i>→</i></a>
          <NavLink id="rooms" label="See the rooms" className="link" />
        </div>
      </div>

      <div className="hero-band">
        <div className="hero-media">
          {HERO.map((h, k) => (
            <div key={h.src} className={`hero-slide ${k === i ? "on" : k === prev ? "prev" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={h.src} alt={h.alt} fetchPriority={k === 0 ? "high" : "low"} loading={k === 0 ? "eager" : "lazy"} />
            </div>
          ))}
        </div>
        <div className="pips" role="tablist" aria-label="Hero photographs">
          {HERO.map((h, k) => (
            <button key={h.src} role="tab" aria-selected={k === i} aria-label={h.alt} className={k === i ? "on" : ""} onClick={() => setI(k)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={h.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
