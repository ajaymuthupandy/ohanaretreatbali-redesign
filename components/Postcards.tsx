"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NEARBY } from "@/lib/data";

/** Postcards from Pererenan: an endless rail that drifts, can be dragged or stepped, and tilts each card as it passes. */
export default function Postcards() {
  const track = useRef<HTMLDivElement>(null);
  const st = useRef({ x: 0, hover: false, drag: false, last: 0, nudge: 0, v: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = st.current;
    const cards = Array.from(el.children) as HTMLElement[];
    const tick = () => {
      const before = s.x;
      if (!s.drag) {
        if (s.nudge) { const step = s.nudge * 0.1; s.x += step; s.nudge -= step; if (Math.abs(s.nudge) < 0.5) s.nudge = 0; }
        else if (!s.hover && !reduce) s.x -= 0.5;
      }
      const half = el.scrollWidth / 2;
      if (s.x <= -half) s.x += half;
      if (s.x > 0) s.x -= half;
      s.v += ((s.x - before) - s.v) * 0.1;
      el.style.transform = `translate3d(${s.x}px,0,0)`;
      if (!reduce) {
        const skew = Math.max(-8, Math.min(8, s.v * 0.6));
        cards.forEach((c) => { c.style.transform = `rotate(${(Number(c.dataset.tilt) || 0) + skew * 0.3}deg) skewX(${skew * 0.4}deg)`; });
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  const step = (dir: number) => {
    const card = track.current?.firstElementChild as HTMLElement | null;
    st.current.nudge += -dir * ((card?.offsetWidth ?? 340) + 28);
  };
  const items = [...NEARBY, ...NEARBY];

  return (
    <section id="nearby" className="frame nearby">
      <div className="near-head">
        <h2 className="h2" data-reveal>Postcards from Pererenan</h2>
        <p data-reveal="0.06">New cafés and restaurants open almost every week. Drag the cards.</p>
        <div className="rail-ctrl" data-reveal="0.1">
          <button className="arrow" onClick={() => step(-1)} aria-label="Previous postcard">←</button>
          <button className="arrow" onClick={() => step(1)} aria-label="Next postcard">→</button>
        </div>
      </div>
      <div
        className="rail"
        onPointerEnter={() => { st.current.hover = true; }}
        onPointerLeave={() => { st.current.hover = false; st.current.drag = false; }}
        onPointerDown={(e) => { st.current.drag = true; st.current.last = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (!st.current.drag) return; st.current.x += e.clientX - st.current.last; st.current.last = e.clientX; }}
        onPointerUp={() => { st.current.drag = false; }}
      >
        <div className="track" ref={track}>
          {items.map((c, k) => (
            <article key={k} className="postcard" data-tilt={[-1.6, 1.2, -0.6, 1.8, -1.2, 0.8][k % 6]} aria-hidden={k >= NEARBY.length}>
              <div className="pc-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/img/${c.img}.webp`} alt={c.title} loading="lazy" draggable={false} />
              </div>
              <div className="pc-text">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="stamp">{c.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
