import { useState } from "react";

// Textos de ejemplo: reemplázalos por testimonios reales de tus clientes.
const ITEMS = [
  {
    q: "Reservé desde el celular a las ocho y a las nueve ya tenía mi plaza. No di ni una vuelta buscando lugar.",
    name: "Camila Rojas",
    role: "Contadora, Temuco",
  },
  {
    q: "El asistente me confirmó la reserva en una sola conversación. Cuando cambió mi horario, la cancelé sin llamar a nadie.",
    name: "Andrés Fuentes",
    role: "Ingeniero civil",
  },
  {
    q: "Veo qué zonas están libres antes de salir de casa. Ya no llego tarde por buscar estacionamiento.",
    name: "Valentina Muñoz",
    role: "Médica residente",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setI((n) => (n + 1) % ITEMS.length);

  return (
    <section
      className={`tband ${paused ? "is-paused" : ""}`}
      aria-label="Testimonios de clientes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wrap-h tgrid rv">
        <span className="tmark" aria-hidden="true">“</span>

        <div className="tquotes">
          {ITEMS.map((t, k) => (
            <figure key={t.name} className={`tq ${k === i ? "on" : ""}`} aria-hidden={k !== i}>
              <blockquote><p>{t.q}</p></blockquote>
              <figcaption><b>{t.name}</b><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>

        {/* El punto activo es el temporizador: al llenarse (5,5 s) pasa a la siguiente cita */}
        <div className="tdots" role="group" aria-label="Elegir testimonio">
          {ITEMS.map((t, k) => (
            <button key={t.name} type="button" className={`tdot ${k === i ? "on" : ""}`}
              aria-label={`Ver testimonio ${k + 1} de ${ITEMS.length}`} aria-current={k === i} onClick={() => setI(k)}>
              <span className="pill"><i className="fill" onAnimationEnd={k === i ? next : undefined} /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
