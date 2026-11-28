import { useMemo } from "react";
import { Icon } from "./Icon";

// Fotos de ejemplo (Unsplash, sin verificar): reemplázalas por fotos propias. Si no cargan, se ve el color de la tarjeta.
const IMG = {
  chat: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=1400&q=70",
  live: "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=1200&q=70",
  gps: "https://images.unsplash.com/photo-1470224114660-3f6686c562eb?auto=format&fit=crop&w=1400&q=70",
};
const ALSO = ["Reservas recurrentes", "Pases mensuales", "Plazas con carga eléctrica", "Acceso preferencial", "Reservas para empresas", "Aviso de fin de horario"];

/* ---------- Widgets de vidrio (.wd) ---------- */
/* Ciclo de 6 s: burbuja del usuario (grafito) → "escribiendo…" → respuesta (lavanda) */
function ChatWidget() {
  return (
    <div className="grid gap-2 text-[12.5px] leading-snug">
      <p className="cb cb-u justify-self-end max-w-[85%] bg-ink text-white rounded-2xl rounded-br-none px-3 py-2">¿Hay plazas mañana a las 10:00?</p>
      <div className="grid">
        <span className="cb cb-t typing [grid-area:1/1] justify-self-start inline-flex gap-1 bg-[#E4DEF7] rounded-2xl rounded-bl-none px-3 py-2.5">
          {[0, 1, 2].map((k) => <i key={k} style={{ "--k": k }} />)}
        </span>
        <p className="cb cb-a [grid-area:1/1] justify-self-start max-w-[85%] bg-[#E4DEF7] text-ink rounded-2xl rounded-bl-none px-3 py-2">Sí, la A-03 está libre. ¿La reservo?</p>
      </div>
    </div>
  );
}

function GateWidget() {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="gate-plate font-mono text-sm font-semibold bg-ink text-white rounded-md px-2 py-0.5">ABCD-12</span>
        <span className="gate-ok w-7 h-7 rounded-full bg-sage text-white grid place-items-center"><Icon name="check" size={16} /></span>
      </div>
      <div className="relative h-5 mt-2 text-[13px] font-semibold">
        <span className="gate-t1 absolute inset-0 text-mute">Leyendo patente…</span>
        <span className="gate-t2 absolute inset-0 text-sage">Acceso abierto</span>
      </div>
    </>
  );
}

function LiveWidget({ spaces }) {
  const zones = useMemo(() => {
    const z = {};
    spaces.forEach((s) => { z[s.zona] ??= { free: 0, total: 0 }; z[s.zona].total++; s.disponible && z[s.zona].free++; });
    return Object.entries(z).slice(0, 2);
  }, [spaces]);
  const slots = spaces.length ? spaces.slice(0, 12) : Array.from({ length: 12 });
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[13px] font-semibold"><i className="pulse-dot w-2 h-2 rounded-full bg-sage inline-block" />Sensores en vivo</span>
        <span className="sig flex items-end gap-1">{[0, 1, 2, 3].map((k) => <i key={k} style={{ "--k": k }} />)}</span>
      </div>
      <div>
        <div className="grid grid-cols-[repeat(12,minmax(0,1fr))] gap-1">
          {slots.map((s, i) => (
            <i key={s?.id ?? i} className={`slot ${!s ? "bg-lapis/10" : s.disponible ? "bg-sage slot-f" : "bg-lapis/25"}`} style={{ "--k": i, aspectRatio: "1 / 1.3" }} />
          ))}
        </div>
        <div className="flex gap-3 mt-2 text-[11px] text-mute">
          <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-sage inline-block" />Libre</span>
          <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-lapis/25 inline-block" />Ocupada</span>
        </div>
      </div>
      <div className="grid gap-2.5 pt-3 border-t border-line">
        {zones.length === 0 && <p className="text-xs text-mute">Cargando zonas…</p>}
        {zones.map(([name, z]) => {
          const occ = z.total ? Math.round(((z.total - z.free) / z.total) * 100) : 0;
          return (
            <div key={name}>
              <div className="flex justify-between text-xs mb-1"><span className="truncate pr-2 font-medium">{name}</span><span className="num font-semibold" data-num>{occ}%</span></div>
              <div className="h-1.5 rounded-full bg-lapis/10 overflow-hidden"><div className="h-full rounded-full bg-lapis transition-[width] duration-[1200ms]" style={{ width: `${occ}%`, transitionTimingFunction: "var(--ease)" }} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GpsWidget() {
  return (
    <>
      <svg viewBox="0 0 200 90" className="w-full block rounded-lg bg-[#EAF1FB]">
        <path d="M0 45H200M70 0V90M140 0V90" stroke="#C4CAD6" strokeWidth="5" strokeLinecap="round" fill="none" />
        <g fill="#fff" stroke="#DDE4EE">
          {[[6, 5, 56], [78, 5, 54], [148, 5, 46], [6, 53, 56], [78, 53, 54], [148, 53, 46]].map(([x, y, w]) => <rect key={x + "-" + y} x={x} y={y} width={w} height="32" rx="6" />)}
        </g>
        <path id="route2" d="M70 88V45H140V14" fill="none" stroke="#2A5C9A" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
        <circle cx="140" cy="12" r="5.5" fill="#2A5C9A" /><circle cx="140" cy="12" r="2" fill="#fff" />
        <circle r="4.5" fill="#2A5C9A" stroke="#fff" strokeWidth="2"><animateMotion dur="6s" repeatCount="indefinite"><mpath href="#route2" /></animateMotion></circle>
      </svg>
      <p className="flex items-center gap-2 mt-2 text-xs font-semibold"><i className="halo w-2 h-2 rounded-full bg-lapis inline-block" /> Llegas en <span className="num" data-num>3 min</span></p>
    </>
  );
}

/* La escena ocupa toda la imagen; el cuadro "Leyendo patente…" (.wd) queda dentro de ella */
function GateScene() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-[#5B7B66] to-[#35503F]" aria-hidden>
      <div className="absolute inset-x-0 bottom-[108px] h-12 bg-white/10"><div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/25" /></div>
      <div className="gate-car absolute left-[6%] bottom-[116px]">
        <svg viewBox="0 0 96 40" width="96"><path d="M6 30v-8c0-3 2-5 5-6l12-3 9-8h26l10 8 14 3c3 1 4 3 4 6v8z" fill="#fff" /><circle cx="26" cy="31" r="6" fill="#35503F" stroke="#fff" strokeWidth="3" /><circle cx="72" cy="31" r="6" fill="#35503F" stroke="#fff" strokeWidth="3" /></svg>
      </div>
      <i className="gate-scan absolute bottom-[112px] w-[2px] h-[48px] rounded bg-melon shadow-[0_0_12px_2px_rgba(255,181,138,.8)]" style={{ left: "calc(6% + 86px)" }} />
      <i className="absolute right-[28%] bottom-[108px] w-1.5 h-[64px] rounded bg-white/80" />
      <i className="gate-arm absolute right-[28%] bottom-[168px] w-[110px] h-[6px] rounded bg-melon" />
    </div>
  );
}

/* ---------- Tarjeta: imagen + widget, encabezado (chip, nombre, etiqueta) y solución ---------- */
function Card({ wide, rev, full, lg, color, strong, icon, name, tag = "Ya en operación", sol, img, scene, widget, delay = 0 }) {
  return (
    <article className={`svc card rv ${wide ? "h" : ""} ${rev ? "rev" : ""}`} style={{ "--c": color, "--cx": strong, "--d": `${delay}s` }}>
      <div className="svc-media">
        <div className="svc-zoom">
          {img && <img src={img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />}
          {scene}
        </div>
        <div className={`wd pn ${full ? "wd-full" : ""} ${lg ? "wd-lg" : ""}`} aria-hidden="true">{widget}</div>
      </div>
      <div className="svc-body">
        <div className="svc-head">
          <span className="svc-chip"><Icon name={icon} size={20} /></span>
          <h3>{name}</h3>
          <span className="svc-tag">{tag}</span>
        </div>
        <p className="sol">{sol}</p>
      </div>
    </article>
  );
}

export default function Services({ spaces }) {
  return (
    <>
      <div className="svc-stack">
        <div className="svc-row">
          <Card color="#CFE0F5" strong="#2A5C9A" icon="chat" name="Asistente con IA" img={IMG.chat} widget={<ChatWidget />}
            sol="Escribe el día y la hora que necesitas. El asistente revisa la disponibilidad, confirma tu plaza y cancela la reserva si cambias de planes." />
          <Card color="#D6E4D4" strong="#4D6B57" icon="scan" name="Acceso sin ticket" scene={<GateScene />} widget={<GateWidget />} delay={0.1}
            sol="La cámara lee tu patente al llegar y la barrera se abre sola. No hay ticket que perder ni fila en la entrada." />
          <Card lg color="#FFE2D0" strong="#B8582B" icon="signal" name="Ocupación en vivo" img={IMG.live} widget={<LiveWidget spaces={spaces} />} delay={0.2}
            sol="Los sensores actualizan cada plaza en tiempo real. Ves qué zonas están libres antes de salir de casa." />
        </div>
      </div>

      <div className="also">
        <span className="rv text-sm font-semibold text-mute">También hacemos</span>
        {ALSO.map((t, i) => <span key={t} className="chip2 rv" style={{ "--d": `${i * 0.12}s` }}>{t}</span>)}
      </div>
    </>
  );
}
