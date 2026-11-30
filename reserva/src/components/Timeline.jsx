import { useEffect, useRef } from "react";
import { Icon } from "./Icon";
import SectionHeader from "./SectionHeader";

// Cada paso toma el color de la paleta cuando se enciende.
const STEPS = [
  { icon: "clock", tag: "Horario", title: "Elige tu horario", text: "Indica la fecha y la hora de inicio y de término.", c: "var(--ink)" },
  { icon: "signal", tag: "Disponibilidad", title: "Revisa las plazas", text: "Ves en tiempo real qué plazas están libres en cada zona.", c: "var(--indigo)" },
  { icon: "chat", tag: "Reserva", title: "Confirma con el asistente", text: "Escribe tu nombre y el asistente confirma tu plaza en el chat.", c: "var(--burgundy)" },
  { icon: "scan", tag: "Acceso", title: "Llega y entra", text: "La cámara lee tu patente y la barrera se abre sola.", c: "var(--indigo-deep)" },
];

export default function Timeline() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const steps = [...el.querySelectorAll(".tl-step")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progreso 0→1 según cuánto se ha desplazado el usuario por la línea de tiempo
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height * 0.7 + vh * 0.35)));
      el.style.setProperty("--p", p.toFixed(4));
      steps.forEach((s, i) => s.classList.toggle("in", p > i / steps.length + 0.02));
      el.classList.toggle("done", p >= 0.995);
      // En vertical, la pista termina en el centro del último nodo
      el.style.setProperty("--le", `${Math.max(steps[steps.length - 1].offsetHeight - 28, 0)}px`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="tl-sec" aria-label="Cómo funciona una reserva">
      <SectionHeader
        title="Reservar toma cuatro pasos,"
        accent="y ninguno es una fila."
        lead="Sigue el recorrido de una reserva, desde que eliges el horario hasta que la barrera se abre."
      />
      <div className="tl" ref={root}>
        <div className="tl-track" aria-hidden="true">
          <i className="tl-fill" />
          <i className="tl-dot" />
        </div>
        <ol className="tl-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="tl-step" style={{ "--c": s.c, "--i": i }}>
              <span className="tl-node"><Icon name={s.icon} size={22} /></span>
              <span className="tl-tag">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
