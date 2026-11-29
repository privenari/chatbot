import { useState } from "react";
import { Words } from "./Reveal";
import { Icon } from "./Icon";

// Fotos de ejemplo (Unsplash, sin verificar): reemplázalas por fotos propias de cada zona.
// Si una no carga, se ve el degradado oscuro de respaldo y el texto sigue legible.
const u = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
const VIEWS = [
  { id: "photo-1506521781263-d8422e82f27a", title: "Nivel 1 · Techado", sub: "Plazas cubiertas" },
  { id: "photo-1590674899484-d5640e854abe", title: "Zona exterior", sub: "Con parquímetro" },
  { id: "photo-1593941707882-a5bba14938c7", title: "Carga eléctrica", sub: "Plazas con enchufe" },
];

export default function HeroImmersive() {
  const [i, setI] = useState(0);
  const go = (k) => setI((k + VIEWS.length) % VIEWS.length);
  const hide = (e) => (e.currentTarget.style.display = "none");

  return (
    <section id="inicio" className="him" aria-label="Estacionamientos en tiempo real">
      <div className="him-bg" aria-hidden="true">
        {VIEWS.map((v, k) => (
          <div key={v.id} className={`him-layer ${k === i ? "on" : ""}`}>
            <img src={u(v.id, 1920)} alt="" onError={hide} loading={k === 0 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
      <div className="him-shade" aria-hidden="true" />

      <div className="wrap-h him-in">
        <div className="on-dark">
          <span className="kicker rv !text-[#B7B9F0]">Estacionamientos en tiempo real</span>
          <h1 className="rvw mt-5 !text-white">
            <Words text="Mira qué plazas están libres." />
            <br />
            <Words className="mel" start={5} text="Resérvalas con el asistente." />
          </h1>
          <p className="lead rv mt-6 !text-white/80" style={{ "--d": ".15s" }}>
            Elige fecha y horario, revisa la ocupación de cada zona y confirma tu plaza en una sola conversación.
          </p>
          <div className="rv mt-8 flex flex-wrap gap-3" style={{ "--d": ".3s" }}>
            <button type="button" className="btn btn-primary" onClick={() => window.dispatchEvent(new Event("open-chat"))}>
              Reservar plaza <Icon name="arrow" size={20} />
            </button>
            {/* Reemplaza el número por el WhatsApp real del recinto */}
            <a className="btn btn-ghost" href="https://wa.me/56900000000" target="_blank" rel="noopener noreferrer">
              <Icon name="wa" size={20} className="text-indigo" /> Escríbenos por WhatsApp
            </a>
          </div>
          <p className="rv mt-5 flex items-center gap-2 text-sm text-white/70" style={{ "--d": ".4s" }}>
            <Icon name="check" size={18} className="text-[#B7B9F0] shrink-0" />
            Siempre un lugar para ti: confirmación inmediata en el chat.
          </p>
        </div>

        {/* Vistas del estacionamiento: al elegir una, la imagen de fondo cambia */}
        <div className="hdock rv" style={{ "--d": ".2s" }}>
          <ul className="hthumbs">
            {VIEWS.map((v, k) => (
              <li key={v.id}>
                <button type="button" className={`hthumb ${k === i ? "on" : ""}`} aria-pressed={k === i} aria-label={`Ver ${v.title}`} onClick={() => setI(k)}>
                  <span className="hthumb-img"><img src={u(v.id, 520)} alt="" loading="lazy" onError={hide} /></span>
                  <span className="hthumb-t">
                    <span><b>{v.title}</b><small>{v.sub}</small></span>
                    <Icon name="arrow" size={16} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="hctrl">
            <span className="num" data-num>{String(i + 1).padStart(2, "0")}</span>
            <span className="hline" aria-hidden="true">
              <i key={i} onAnimationEnd={() => go(i + 1)} />
            </span>
            <span className="num" data-num>{String(VIEWS.length).padStart(2, "0")}</span>
            <span className="ml-auto flex gap-3">
              <button type="button" className="hbtn prev" aria-label="Vista anterior" onClick={() => go(i - 1)}><Icon name="arrow" size={20} /></button>
              <button type="button" className="hbtn next" aria-label="Vista siguiente" onClick={() => go(i + 1)}><Icon name="arrow" size={20} /></button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
