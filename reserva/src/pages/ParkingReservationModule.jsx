// src/pages/ParkingReservationModule.jsx
import { useState, useEffect, useCallback } from "react";
import ParkingGrid from "../components/ParkingGrid";
import ParkingChatPanel from "../components/ParkingChatPanel";
import HeroStage from "../components/HeroStage";
import Testimonials from "../components/Testimonials";
import SectionHeader from "../components/SectionHeader";
import { Icon } from "../components/Icon";
import { Words } from "../components/Reveal";
import Services from "../components/Services";
import { fetchParkingSpaces } from "../services/parkingApi";

// Reemplaza por una fotografía propia del recinto (se muestra sobre un degradado de respaldo).
const HERO_IMG =
  "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1600&q=70";

function getTodayLocal() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now - offset).toISOString().split("T")[0];
}

export default function ParkingReservationModule() {
  const [selectedDate, setSelectedDate] = useState(getTodayLocal);
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("12:00");
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chatDraft, setChatDraft] = useState("");

  const loadSpaces = useCallback(async () => {
    if (!selectedDate || !startTime || !endTime || startTime >= endTime) return;
    setLoading(true);
    setError("");
    try {
      const data = await fetchParkingSpaces(`${selectedDate}T${startTime}:00`, `${selectedDate}T${endTime}:00`);
      setSpaces(data.espacios || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedDate, startTime, endTime]);

  useEffect(() => { loadSpaces(); }, [loadSpaces]);

  const handleSelectSpot = (spot) =>
    setChatDraft(
      `Quiero reservar el espacio ${spot.codigo} para el ${selectedDate} entre las ${startTime} y las ${endTime}. Mi nombre es `
    );

  return (
    <section id="espacios" className="sec relative !pt-0 !pb-[clamp(48px,6vw,88px)]">
      <div className="hero">
        <div className="wrap-h hero-grid">
          <div className="hero-text">
            <span className="kicker rv">Estacionamientos en tiempo real</span>
            <h1 className="rvw mt-5">
              <Words text="Mira qué plazas están libres." />
              <br />
              <Words className="mel" start={5} text="Resérvalas con el asistente." />
            </h1>
            <p className="lead rv mt-6" style={{ "--d": ".15s" }}>
              Elige fecha y horario, revisa la ocupación de cada zona y confirma tu plaza en una sola conversación.
            </p>
            <div className="rv mt-8 flex flex-wrap gap-3" style={{ "--d": ".3s" }}>
              <button type="button" className="btn btn-primary" onClick={() => window.dispatchEvent(new Event("open-chat"))}>
                Reservar plaza <Icon name="arrow" size={20} />
              </button>
              {/* Reemplaza el número por el WhatsApp real del recinto */}
              <a className="btn btn-ghost" href="https://wa.me/56900000000" target="_blank" rel="noopener noreferrer">
                <Icon name="wa" size={20} className="text-sage" /> Escríbenos por WhatsApp
              </a>
            </div>
          </div>
          <p className="hero-note rv flex items-center gap-2 text-sm text-mute" style={{ "--d": ".4s" }}>
              <Icon name="check" size={18} className="text-lapis shrink-0" />
              Siempre un lugar para ti: confirmación inmediata en el chat.
            </p>
          <HeroStage image={HERO_IMG} />
        </div>
      </div>

      <Testimonials />

      <div className="wrap relative pt-[clamp(44px,5.5vw,76px)]">
        <SectionHeader
          title="Revisa la ocupación de cada zona en tiempo real,"
          accent="y reserva solo las plazas que están libres."
          lead="Cambia la fecha o el horario y la ocupación se actualiza. Reserva con un clic sobre la plaza o escríbele al asistente."
        />
        {error && (
          <div role="alert" className="mb-8 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-700">{error}</div>
        )}
        <Services spaces={spaces} />

        <div id="plazas" className="mt-[clamp(36px,4.5vw,64px)]">
          <ParkingGrid
            spaces={spaces}
            loading={loading}
            selectedDate={selectedDate}
            startTime={startTime}
            endTime={endTime}
            onDateChange={setSelectedDate}
            onStartTimeChange={setStartTime}
            onEndTimeChange={setEndTime}
            onRefresh={loadSpaces}
            onSelectSpotForChat={handleSelectSpot}
          />
        </div>
      </div>

      <ParkingChatPanel
        externalDraft={chatDraft}
        onClearDraft={() => setChatDraft("")}
        onBookingStateChanged={loadSpaces}
      />
    </section>
  );
}
