"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { DOORS, ROOMS } from "@/lib/data";

const src = (n: string) => `/img/${n}.webp`;
const N = DOORS.length;

/** The eight rooms as a slider: drag, swipe, arrows or autoplay. Photos drift against the slide for depth; thumbnails flip the active photo in 3D. */
export default function Rooms() {
  const [open, setOpen] = useState(0);
  const [pics, setPics] = useState<string[]>(DOORS.map((d) => d.img));
  const [hold, setHold] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x0: number; base: number; dx: number } | null>(null);
  const room = ROOMS[DOORS[open].r];

  const maxX = () => {
    const t = track.current, v = view.current;
    return t && v ? Math.max(0, t.scrollWidth - v.clientWidth) : 0;
  };
  const posOf = (k: number) => {
    const s = track.current?.children[k] as HTMLElement | undefined;
    return Math.min(s ? s.offsetLeft : 0, maxX());
  };

  const move = useCallback((k: number, instant = false) => {
    const t = track.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = instant || reduce ? 0 : 1.15;
    gsap.to(t, { x: -posOf(k), duration: d, ease: "expo.inOut", overwrite: true });
    Array.from(t.children).forEach((s, j) => {
      const img = s.querySelector("img");
      if (img) gsap.to(img, { xPercent: j < k ? 7 : j > k ? -7 : 0, duration: d * 1.1, ease: "expo.inOut", overwrite: true });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (k: number) => setOpen(((k % N) + N) % N);

  useEffect(() => { move(open); }, [open, move]);
  useEffect(() => {
    const onResize = () => move(open, true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open, move]);

  useEffect(() => {
    if (hold) return;
    const id = setTimeout(() => go(open + 1), 5000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, hold]);

  const flipTo = (img: string) => {
    const face = track.current?.children[open]?.querySelector<HTMLElement>(".face");
    if (!face || pics[open] === img) return;
    const swap = () => setPics((p) => p.map((v, k) => (k === open ? img : v)));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return swap();
    gsap.timeline()
      .to(face, { rotateY: 90, duration: 0.35, ease: "power2.in", onComplete: swap })
      .fromTo(face, { rotateY: -90 }, { rotateY: 0, duration: 0.6, ease: "expo.out" });
  };

  return (
    <section id="rooms" className="frame rooms" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <div className="rooms-head">
        <h2 className="h2" data-reveal>Eight rooms, four ways to stay</h2>
        <div className="rooms-ctrl" data-reveal="0.08">
          <p>Never more than 24 guests. Drag to look inside.</p>
          <div className="ctrl-row">
            <button className="arrow" onClick={() => go(open - 1)} aria-label="Previous room">←</button>
            <button className="arrow" onClick={() => go(open + 1)} aria-label="Next room">→</button>
            <span className="progress" aria-hidden="true"><i style={{ transform: `scaleX(${(open + 1) / N})` }} /></span>
          </div>
        </div>
      </div>

      <div
        className="slider"
        ref={view}
        onPointerDown={(e) => {
          drag.current = { x0: e.clientX, base: Number(gsap.getProperty(track.current, "x")) || 0, dx: 0 };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || !track.current) return;
          d.dx = e.clientX - d.x0;
          gsap.set(track.current, { x: Math.max(-maxX() - 80, Math.min(80, d.base + d.dx)) });
        }}
        onPointerUp={() => {
          const d = drag.current; drag.current = null;
          if (!d) return;
          if (Math.abs(d.dx) > 60) go(open + (d.dx < 0 ? 1 : -1));
          else move(open);
        }}
        onPointerCancel={() => { drag.current = null; move(open); }}
      >
        <div className="slider-track" ref={track}>
          {DOORS.map((d, k) => (
            <div key={k} className={`slide ${k === open ? "on" : ""}`} onClick={() => k !== open && go(k)} role="group" aria-roledescription="slide" aria-label={ROOMS[d.r].name}>
              <div className="face">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src(pics[k])} alt={`${ROOMS[d.r].name} at Ohana Retreat Bali`} loading={k < 3 ? "eager" : "lazy"} draggable={false} />
              </div>
              <span className="label">{ROOMS[d.r].name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="room-detail">
        <div key={`n${open}`} className="h3 swap">
          {room.name}
          <span>{room.units}</span>
        </div>
        <div key={`t${open}`} className="swap">
          <p>{room.text}</p>
          <p className="feat">{room.feat}</p>
        </div>
        <div className="thumbs" aria-label={`${room.name} photographs`}>
          {room.imgs.map((m) => (
            <button key={m} className={pics[open] === m ? "on" : ""} onClick={() => flipTo(m)} aria-label={`Show ${m.replace(/-/g, " ")}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(m)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
