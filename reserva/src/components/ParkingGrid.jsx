import { useState } from "react";
import { Car, Zap, Accessibility, MapPin, RefreshCw, Clock, Calendar } from "lucide-react";
import { useCountUp } from "./Reveal";

const TYPE_CONFIG = {
  estandar: { label: "Estándar", icon: Car, badge: "bg-stone-100 text-ink border-line" },
  electrico: { label: "Carga eléctrica", icon: Zap, badge: "bg-burgundy/10 text-burgundy-dark border-burgundy/25" },
  discapacitados: { label: "Acceso preferencial", icon: Accessibility, badge: "bg-indigo/10 text-indigo border-indigo/20" },
};
const FILTERS = [["todos", "Todas"], ["estandar", "Estándar"], ["electrico", "Carga eléctrica"], ["discapacitados", "Acceso preferencial"]];
const PRESETS = [
  { label: "Mañana", s: "08:00", e: "12:00" },
  { label: "Tarde", s: "14:00", e: "18:00" },
  { label: "Día completo", s: "08:00", e: "20:00" },
];

const glow = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function Field({ label, icon: Icon, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/70">
        <Icon className="w-3.5 h-3.5" /> {label}
      </span>
      {children}
    </label>
  );
}

export default function ParkingGrid({
  spaces, loading, selectedDate, startTime, endTime,
  onDateChange, onStartTimeChange, onEndTimeChange, onRefresh, onSelectSpotForChat,
}) {
  const [typeFilter, setTypeFilter] = useState("todos");
  const [onlyFree, setOnlyFree] = useState(false);

  const availableCount = spaces.filter((s) => s.disponible).length;
  const pct = spaces.length ? Math.round((availableCount / spaces.length) * 100) : 0;
  const [freeShown, countRef] = useCountUp(availableCount);

  const groupedByZone = spaces.reduce((acc, s) => ((acc[s.zona] ||= []).push(s), acc), {});
  const visible = (list) => list.filter((s) => (typeFilter === "todos" || s.tipo === typeFilter) && (!onlyFree || s.disponible));
  const zones = Object.entries(groupedByZone).filter(([, list]) => visible(list).length);

  return (
    <div className="card rv overflow-hidden">
      {/* Cabecera */}
      <div className="indigo-hero relative p-6 sm:p-8 pb-7 text-white">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <h2 className="!text-[clamp(28px,3vw,40px)] !text-white">Plazas disponibles</h2>
            <p className="text-white/75 mt-2 max-w-[56ch]">
              Cambia el horario para actualizar la ocupación. Haz clic en una plaza libre para pedirla al asistente.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <span ref={countRef} data-num className="num inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white text-ink text-sm font-semibold shadow-soft">
              <i className="pulse-dot w-2 h-2 rounded-full bg-indigo inline-block" />
              {freeShown} de {spaces.length} libres
            </span>
            <button onClick={onRefresh} disabled={loading} title="Actualizar disponibilidad" aria-label="Actualizar disponibilidad"
              className="refresh press w-11 h-11 grid place-items-center rounded-full bg-white text-ink shadow-soft transition-colors hover:bg-stone-100 disabled:opacity-60">
              <RefreshCw className={`w-[18px] h-[18px] ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-[repeat(3,minmax(0,1fr))]">
          <Field label="Fecha" icon={Calendar}>
            <input type="date" value={selectedDate} onChange={(e) => onDateChange(e.target.value)} className="field" />
          </Field>
          <Field label="Hora de inicio" icon={Clock}>
            <input type="time" value={startTime} onChange={(e) => onStartTimeChange(e.target.value)} className="field" />
          </Field>
          <Field label="Hora de término" icon={Clock}>
            <input type="time" value={endTime} onChange={(e) => onEndTimeChange(e.target.value)} className="field" />
          </Field>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-white/70 mr-1">Horarios rápidos</span>
          {PRESETS.map((p) => {
            const on = startTime === p.s && endTime === p.e;
            return (
              <button key={p.label} type="button" onClick={() => { onStartTimeChange(p.s); onEndTimeChange(p.e); }}
                className={`press rounded-full px-3.5 py-1.5 text-[13px] font-medium border transition-colors ${on ? "bg-white text-[#1B1A4E] border-white" : "border-white/30 text-white hover:bg-white/10"}`}>
                {p.label}
              </button>
            );
          })}
        </div>

        {startTime >= endTime && <p className="text-sm text-[#e3a6ba] mt-3">La hora de término debe ser posterior a la de inicio.</p>}

        {/* Barra de disponibilidad total */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15" aria-hidden>
          <div className="h-full bg-burgundy transition-[width] duration-[1200ms]" style={{ width: `${pct}%`, transitionTimingFunction: "var(--ease)" }} />
        </div>
      </div>

      {/* Barra de filtros */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-b border-line bg-white">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo de plaza">
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={typeFilter === key} onClick={() => setTypeFilter(key)}
              className={`press rounded-full px-3.5 py-1.5 text-[13px] font-medium border transition-colors ${typeFilter === key ? "bg-indigo text-white border-indigo" : "bg-white text-ink border-line hover:border-indigo"}`}>
              {label}
            </button>
          ))}
        </div>
        <label className="inline-flex items-center gap-2.5 text-sm font-medium cursor-pointer select-none">
          <input type="checkbox" className="sr-only peer" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} />
          <span className="relative w-10 h-6 rounded-full bg-line transition-colors peer-checked:bg-indigo peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-burgundy after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:rounded-full after:bg-white after:shadow after:transition-transform after:duration-300 peer-checked:after:translate-x-4" />
          Solo libres
        </label>
      </div>

      {/* Plazas por zona */}
      <div className="p-6 sm:p-8 grid gap-10">
        {spaces.length === 0 && loading && (
          <div className="grid gap-3.5 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))] xl:grid-cols-[repeat(4,minmax(0,1fr))]" aria-hidden>
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="shimmer h-[118px] rounded-2xl" />)}
          </div>
        )}
        {spaces.length === 0 && !loading && <p className="text-mute text-center py-10">No hay plazas para mostrar. Ajusta el horario.</p>}
        {spaces.length > 0 && zones.length === 0 && <p className="text-mute text-center py-10">Ninguna plaza coincide con los filtros.</p>}

        {zones.map(([zona, all]) => {
          const free = all.filter((s) => s.disponible).length;
          const occ = Math.round(((all.length - free) / all.length) * 100);
          return (
            <div key={zona}>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-xl bg-indigo/10 text-indigo grid place-items-center"><MapPin className="w-4 h-4" /></span>
                <h3>{zona}</h3>
                <span className="num text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo/15 text-[#2F2E7D]" data-num>{free} libres</span>
                <span className="hidden sm:flex items-center gap-2 ml-auto text-xs text-mute">
                  <span className="num" data-num>{occ}% ocupado</span>
                  <span className="w-28 h-1.5 rounded-full bg-indigo/10 overflow-hidden"><i className="block h-full rounded-full bg-indigo" style={{ width: `${occ}%` }} /></span>
                </span>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))] xl:grid-cols-[repeat(4,minmax(0,1fr))]">
                {visible(all).map((spot, idx) => {
                  const t = TYPE_CONFIG[spot.tipo] || TYPE_CONFIG.estandar;
                  const Icon = t.icon;
                  return (
                    <button key={spot.id} type="button" disabled={!spot.disponible} onClick={() => onSelectSpotForChat(spot)}
                      onPointerMove={glow} style={{ "--k": Math.min(idx, 12) }}
                      className={`spot-card text-left p-4 rounded-2xl border flex flex-col gap-3 ${spot.disponible ? "border-line bg-white cursor-pointer" : "spot-busy border-line bg-stone-100/70 opacity-70 cursor-not-allowed"}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-semibold tracking-tight">{spot.codigo}</span>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${spot.disponible ? "bg-indigo/10 text-[#2F2E7D]" : "bg-burgundy/10 text-burgundy-dark"}`}>
                          <i className={`w-1.5 h-1.5 rounded-full ${spot.disponible ? "bg-indigo" : "bg-burgundy/100"}`} />
                          {spot.disponible ? "Libre" : "Ocupada"}
                        </span>
                      </div>
                      <span className={`inline-flex self-start items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border whitespace-nowrap ${t.badge}`}>
                        <Icon className="w-3.5 h-3.5 shrink-0" /> {t.label}
                      </span>
                      <span className={`mt-auto pt-3 border-t border-line text-xs font-semibold ${spot.disponible ? "text-indigo" : "text-mute"}`}>
                        {spot.disponible ? "Reservar esta plaza →" : "No disponible en este horario"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
