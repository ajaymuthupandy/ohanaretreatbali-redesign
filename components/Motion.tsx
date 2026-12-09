"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window { __lenis?: Lenis }
}

/** Smooth scroll + every scroll-triggered animation, scoped and reverted on unmount. */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // keep --footer-h equal to the real footer height
    const footer = document.querySelector<HTMLElement>(".footer");
    const ro = new ResizeObserver(() => {
      if (footer) root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      ScrollTrigger.refresh();
    });
    if (footer) ro.observe(footer);

    let lenis: Lenis | undefined;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.to(el, {
          opacity: 1, y: 0, duration: 1.1, ease: "expo.out",
          delay: Number(el.dataset.reveal || 0),
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el, i) => {
        gsap.to(el, {
          clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "expo.inOut",
          delay: (i % 6) * 0.08,
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
          onComplete: () => { el.style.clipPath = "none"; },
        });
      });
      // parallax stays inside its section (sections clip overflow)
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const s = Number(el.dataset.speed);
        gsap.fromTo(el, { yPercent: -s }, {
          yPercent: s, ease: "none",
          scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      // numbers count up once
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count); const suf = el.dataset.suffix || ""; const o = { v: 0 };
        gsap.to(o, { v: end, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => { el.textContent = Math.round(o.v) + suf; } });
      });
    });

    root.classList.add("ready");
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(onLoad);

    return () => {
      ctx.revert();
      ro.disconnect();
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return null;
}

/** Land a section exactly under the header. */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY;
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 0;
  const y = id === "home" ? 0 : offset - header;
  if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y });
  history.replaceState(null, "", `#${id}`);
}
