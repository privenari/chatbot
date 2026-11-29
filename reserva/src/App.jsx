import { useEffect, useRef } from "react";
import ParkingReservationModule from "./pages/ParkingReservationModule";
import { useReveal } from "./components/Reveal";
import { Icon, IconSprite } from "./components/Icon";

function Header() {
  const hdr = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      hdr.current?.style.setProperty("--sp", h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1));
      hdr.current?.classList.toggle("on", h.scrollTop > 8);
      h.style.setProperty("--sy", h.scrollTop);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header ref={hdr} className="hdr">
      <div className="hdr-in">
        <a href="#espacios" className="logo" aria-label="Privenari Park, inicio">
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path fill="#fff" d="M2.5 16.5v-4c0-.9.5-1.6 1.3-1.9l2.6-1 1.7-3.1c.3-.5.8-.8 1.4-.8h5c.6 0 1.1.3 1.4.8l1.7 3.1 2.6 1c.8.3 1.3 1 1.3 1.9v4z" />
              <path fill="#2F2E7D" d="M9.3 7.1h5.4l1.4 2.7H7.9z" />
              <circle cx="7" cy="17" r="2.3" fill="#1B1A4E" stroke="#fff" strokeWidth="1.4" />
              <circle cx="17" cy="17" r="2.3" fill="#1B1A4E" stroke="#fff" strokeWidth="1.4" />
            </svg>
          </span>
          <span className="logo-text">Privenari Park</span>
        </a>
        <nav className="nav-d" aria-label="Principal">
          <a href="#espacios" className="lnk">Espacios</a>
        </nav>
        <button type="button" className="btn btn-indigo btn-sm hdr-cta"
          onClick={() => window.dispatchEvent(new Event("open-chat"))}>
          Reservar plaza <Icon name="arrow" size={18} />
        </button>
      </div>
    </header>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <IconSprite />
      <Header />
      <main>
        <ParkingReservationModule />
      </main>
      <footer className="bg-[#0a1328] text-white/70 py-10 text-sm">
        <div className="wrap flex flex-wrap items-center justify-between gap-3">
          <span className="font-display font-semibold text-white">Privenari Park</span>
          <span>© {new Date().getFullYear()} Privenari Park. Todos los derechos reservados.</span>
        </div>
      </footer>
    </>
  );
}
