import { Words } from "./Reveal";

// Marcas de ejemplo (ficticias): reemplázalas por los logos reales de tus clientes o aliados.
const MARKS = [
  <circle key="a" cx="12" cy="12" r="8.5" />,
  <rect key="b" x="4" y="4" width="16" height="16" rx="4" />,
  <path key="c" d="M12 4l9 16H3z" />,
  <path key="d" d="M5 19V5M12 19V10M19 19V3" />,
  <path key="e" d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />,
  <g key="f"><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3" /></g>,
  <path key="g" d="M3 14c3-6 6-6 9 0s6 6 9 0" />,
  <path key="h" d="M12 4v16M4 12h16" />,
];
const BRANDS = ["Aurora Seguros", "Norte Logística", "Clínica Andina", "Araucanía Retail", "Torre Central", "Volcán Energía", "Lago Hoteles", "Cordillera Banco"];

function Row({ hidden }) {
  return (
    <ul className="brands-row" aria-hidden={hidden || undefined}>
      {BRANDS.map((name, i) => (
        <li key={name} className="brand">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {MARKS[i % MARKS.length]}
          </svg>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

/** Pasarela de marcas en una sola fila: bucle continuo, se pausa con el cursor encima. */
export default function BrandStrip() {
  return (
    <section className="brands rv" aria-label="Empresas que confían en nosotros">
      <h2 className="brands-title rvw">
        <Words text="Empresas que confían en nosotros" />{" "}
        <Words className="mel" start={5} text="para estacionar cada día." />
      </h2>
      <div className="brands-mask">
        <div className="brands-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
