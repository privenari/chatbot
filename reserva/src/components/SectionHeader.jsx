import { Words } from "./Reveal";

/**
 * Cabecera de sección estándar (.sh): título a la izquierda, bajada a la derecha.
 * Se reutiliza en servicios, áreas y proceso.
 * `title` va en grafito y `accent` (la promesa) en lapislázuli (.mel).
 */
export default function SectionHeader({ kicker, title, accent, lead }) {
  const offset = title.split(" ").length;
  return (
    <header className="sh">
      <div>
        {kicker && <span className="kicker rv">{kicker}</span>}
        <h2 className={`rvw ${kicker ? "mt-4" : ""}`}>
          <Words text={title} />
          {accent && (
            <>
              {" "}
              <Words className="mel" start={offset} text={accent} />
            </>
          )}
        </h2>
      </div>
      {lead && <p className="lead rv" style={{ "--d": ".15s" }}>{lead}</p>}
    </header>
  );
}
