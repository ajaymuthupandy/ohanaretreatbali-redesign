/* eslint-disable @next/next/no-img-element */
import Header, { NavLink } from "@/components/Header";
import Hero from "@/components/Hero";
import Rooms from "@/components/Rooms";
import Tiles from "@/components/Tiles";
import Postcards from "@/components/Postcards";
import Day from "@/components/Day";
import Motion from "@/components/Motion";
import { DIRECTIONS, MAP, NAV, PHONE, ROOMS, WA } from "@/lib/data";
import FooterSunset from "@/components/FooterSunset";


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Day />

        <Rooms />

        <section id="spaces" className="frame spaces">
          <div className="spaces-head">
            <h2 className="h2" data-reveal>A rooftop, a pool and a kitchen to share</h2>
            <p data-reveal="0.08">With 24 guests at most, there is never a crowd at the rooftop bar. Scroll, or tap a photo to turn it.</p>
          </div>
          <Tiles />
        </section>

        <Postcards />

        <section id="contact" className="frame contact">
          <div className="contact-copy">
            <h2 className="h2" data-reveal>Check availability first</h2>
            <p className="lead" data-reveal="0.06">Book direct with us. WhatsApp gets the fastest reply.</p>
            <div className="contact-lines" data-reveal="0.12">
              <a href={WA} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span>{PHONE}</a>
              <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer"><span>Find us</span>Pererenan, Canggu, Bali</a>
            </div>
            <div className="contact-cta" data-reveal="0.18">
              <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Book on WhatsApp <i>→</i></a>
              <a className="link" href={DIRECTIONS} target="_blank" rel="noopener noreferrer">Get directions</a>
            </div>
          </div>
          <figure className="pc pc-map" data-reveal="0.1">
            <div className="pc-frame">
              <iframe src={MAP} title="Ohana Retreat Bali on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <figcaption><span>Ohana Retreat, Pererenan</span><span className="stamp">Bali</span></figcaption>
          </figure>
          <figure className="pc pc-photo" data-reveal="0.18">
            <div className="pc-frame">
              <img src="/img/exterior-and-pool.webp" alt="Ohana Retreat Bali pool and building" loading="lazy" />
            </div>
            <figcaption><span>800 m to the beach</span></figcaption>
          </figure>
        </section>
      </main>

      <footer className="footer">
        <div className="f-top">
          <div className="f-brand">
            <NavLink id="home" label="Ohana Retreat Bali" className="f-logo">
              <img src="/img/ohana-logo-h.webp" alt="Ohana Retreat Bali" />
            </NavLink>
            <p>Eight boutique rooms and apartments, 800 m from Pererenan Beach.</p>
          </div>
          <nav aria-label="Footer" className="f-nav">
            <div className="f-col">
              <NavLink id="home" label="Home" />
              {NAV.slice(0, 2).map((n) => <NavLink key={n.id} {...n} />)}
            </div>
            <div className="f-col">
              {NAV.slice(2).map((n) => <NavLink key={n.id} {...n} />)}
            </div>
          </nav>
          <div className="f-col f-rooms">
            {ROOMS.map((r) => <NavLink key={r.name} id="rooms" label={r.name} />)}
          </div>
          <div className="f-col f-contact">
            <a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp {PHONE}</a>
            <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer">Pererenan, Canggu, Bali</a>
            <FooterSunset />
            <a className="btn dark f-btn" href={WA} target="_blank" rel="noopener noreferrer">Book your stay <i>→</i></a>
          </div>
        </div>
        <div className="f-bottom">
          <span>© 2026 Ohana Retreat Bali</span>
          <span>Apartments near the beach in Canggu</span>
        </div>
      </footer>
      <Motion />
    </>
  );
}
