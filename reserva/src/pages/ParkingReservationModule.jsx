// src/pages/ParkingReservationModule.jsx
import { useState, useEffect, useCallback } from "react";
import ParkingGrid from "../components/ParkingGrid";
import ParkingChatPanel from "../components/ParkingChatPanel";
import HeroImmersive from "../components/HeroImmersive";
import Testimonials from "../components/Testimonials";
import SectionHeader from "../components/SectionHeader";
import Services from "../components/Services";
import { fetchParkingSpaces } from "../services/parkingApi";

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
      <HeroImmersive />

      <Testimonials />

      <div className="wrap relative pt-[clamp(44px,5.5vw,76px)]">
        <SectionHeader
          title="Revisa la ocupación de cada zona en tiempo real,"
          accent="y reserva solo las plazas que están libres."
          lead="Cambia la fecha o el horario y la ocupación se actualiza. Reserva con un clic sobre la plaza o escríbele al asistente."
        />
        {error && (
          <div role="alert" className="mb-8 p-4 rounded-2xl bg-burgundy/10 border border-burgundy/30 text-sm text-burgundy-dark">{error}</div>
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
