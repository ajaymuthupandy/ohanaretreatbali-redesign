"use client";

import { useEffect, useState } from "react";
import { NAV, WA } from "@/lib/data";
import { goTo } from "./Motion";

export function NavLink({ id, label, className, onClick, children }: { id: string; label: string; className?: string; onClick?: () => void; children?: React.ReactNode }) {
  return (
    <a
      href={`#${id}`}
      className={className}
      onClick={(e) => { e.preventDefault(); onClick?.(); goTo(id); }}
    >
      {children ?? label}
    </a>
  );
}

export default function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
  }, [open]);

  return (
    <>
      <header className="header">
        <NavLink id="home" label="Ohana Retreat Bali" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/ohana-logo-h.webp" alt="Ohana Retreat Bali" />
        </NavLink>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => <NavLink key={n.id} {...n} className={active === n.id ? "on" : ""} />)}
        </nav>
        <a className="btn dark" href={WA} target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
        <button className={`burger ${open ? "open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </header>
      <div className={`mnav ${open ? "open" : ""}`}>
        {NAV.map((n) => <NavLink key={n.id} {...n} onClick={() => setOpen(false)} />)}
        <a className="btn dark" style={{ marginTop: 20, alignSelf: "flex-start" }} href={WA} target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
      </div>
    </>
  );
}
