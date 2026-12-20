import LoveAssistant from "./components/LoveAssistant";
import { useState, useEffect } from "react";
import { STATIONS, CURRENT_STATION, getRailSystemState } from "./data/linea1";
import "./App.css";

function SideTrainIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 44 18" className={`side-train-svg ${className}`}>
      <rect x="1" y="2" width="42" height="13" rx="5" fill="currentColor" />
      <rect x="6" y="5" width="7" height="5" rx="1.5" fill="#ffffff" opacity="0.9" />
      <rect x="16" y="5" width="7" height="5" rx="1.5" fill="#ffffff" opacity="0.9" />
      <rect x="26" y="5" width="7" height="5" rx="1.5" fill="#ffffff" opacity="0.9" />
      <circle cx="10" cy="15.5" r="2" fill="#1e293b" />
      <circle cx="34" cy="15.5" r="2" fill="#1e293b" />
    </svg>
  );
}

function FrontTrainIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="3" width="16" height="14" rx="3" />
      <path d="M4 11h16" />
      <circle cx="8.5" cy="14.5" r="1" fill="currentColor" />
      <circle cx="15.5" cy="14.5" r="1" fill="currentColor" />
      <path d="M7 20l2-3M17 20l-2-3" />
    </svg>
  );
}

function App() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nowMinutes =
    now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;

  const {
    activeTrains,
    remainingToBayovar,
    remainingToVes,
    isLastTrainActiveToVes,
    isLastTrainActiveToBayovar,
  } = getRailSystemState(nowMinutes);

  const formattedTime = now.toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const trainsToBayovar = activeTrains.filter((t) => t.direction === "bayovar");
  const trainsToVes = activeTrains.filter((t) => t.direction === "ves");

  return (
    <div className="metro-app">
      <nav className="top-navbar">
        <div className="brand-group">
          {/*<span className="metro-logo">❤️</span>
          <div className="brand-text">
            <strong>Metro</strong>
            <span>de Lima</span>
          </div>*/}
          <span className="nav-divider" />
          <span className="line-name"> Trenes de Línea 1</span>
        </div>
        <div className="live-indicator">
          {/*<span className="live-dot" />*/}
          <span>Para Angela ❤️</span>
        </div>
      </nav>

      <div className="content-wrapper">
        <header className="station-pill">
          <FrontTrainIcon className="pill-icon" />
          <h1>Estación {CURRENT_STATION.name}</h1>
        </header>

        <div className="clock-pill" aria-label="Hora actual">
          <span className="clock-icon">🕒</span>
          <span>{formattedTime}</span>
        </div>
        <LoveAssistant now={now} nowMinutes={nowMinutes} />

        {/* Contadores alineados: Bayóvar (izquierda) y Villa El Salvador (derecha) */}
        <section className="counters-grid">
          <div className="counter-card bay-card">
            <div className="counter-icon-circle green">
              <FrontTrainIcon className="card-train-icon" />
            </div>
            <div className="counter-label">
              <span>Trenes restantes hacia</span>
              <strong>Bayóvar (←)</strong>
            </div>
            <span className="counter-sep" />
            <span className="counter-value green">{remainingToBayovar}</span>
          </div>

          <div className="counter-card ves-card">
            <div className="counter-icon-circle blue">
              <FrontTrainIcon className="card-train-icon" />
            </div>
            <div className="counter-label">
              <span>Trenes restantes hacia</span>
              <strong>Villa El Salvador (→)</strong>
            </div>
            <span className="counter-sep" />
            <span className="counter-value blue">{remainingToVes}</span>
          </div>
        </section>

        {(isLastTrainActiveToVes || isLastTrainActiveToBayovar) && (
          <div className="last-train-alert" role="status">
            ⚠️ <strong>AVISO:</strong> El último tren del día se encuentra en circulación
            {isLastTrainActiveToVes && isLastTrainActiveToBayovar
              ? " en ambos sentidos (Bayóvar y Villa El Salvador)."
              : isLastTrainActiveToBayovar
              ? " hacia Bayóvar."
              : " hacia Villa El Salvador."}
          </div>
        )}

        <main className="board-card">
          <div className="board-scroll">
            <div className="rail-diagram">
              <div className="stations-row">
                {STATIONS.map((st) => (
                  <div
                    key={st.id}
                    className={`station-header-item ${st.isCurrent ? "is-current" : ""}`}
                    style={{ left: `${st.positionPercent}%` }}
                  >
                    <span className="station-name-tag" title={st.name}>
                      {st.shortName}
                    </span>
                    <div className="station-guide-line" />
                  </div>
                ))}
              </div>

              {/* VÍA 1: Hacia Bayóvar (hacia la izquierda ←) */}
              <div className="track-row">
                <div className="track-direction-badge bay">
                  ← Vía hacia Bayóvar
                </div>
                <div className="track-line-container">
                  <div className="rail-bar bay-rail" />
                  {STATIONS.map((st) => (
                    <span
                      key={`bay-dot-${st.id}`}
                      className={`station-node ${st.isCurrent ? "current-node" : ""}`}
                      style={{ left: `${st.positionPercent}%` }}
                    />
                  ))}
                  {trainsToBayovar.map((train) => (
                    <div
                      key={train.id}
                      className={`train-marker ${train.category}`}
                      style={{ left: `${train.positionPercent}%` }}
                      title={
                        train.isLastTrain
                          ? "Último tren hacia Bayóvar"
                          : "Tren en servicio hacia Bayóvar"
                      }
                    >
                      {train.isLastTrain && (
                        <span className="last-train-tag">ÚLTIMO TREN</span>
                      )}
                      <SideTrainIcon />
                    </div>
                  ))}
                </div>
              </div>

              {/* VÍA 2: Hacia Villa El Salvador (hacia la derecha →) */}
              <div className="track-row">
                <div className="track-direction-badge ves">
                  Vía hacia Villa El Salvador →
                </div>
                <div className="track-line-container">
                  <div className="rail-bar ves-rail" />
                  {STATIONS.map((st) => (
                    <span
                      key={`ves-dot-${st.id}`}
                      className={`station-node ${st.isCurrent ? "current-node" : ""}`}
                      style={{ left: `${st.positionPercent}%` }}
                    />
                  ))}
                  {trainsToVes.map((train) => (
                    <div
                      key={train.id}
                      className={`train-marker ${train.category}`}
                      style={{ left: `${train.positionPercent}%` }}
                      title={
                        train.isLastTrain
                          ? "Último tren hacia Villa El Salvador"
                          : "Tren en servicio hacia Villa El Salvador"
                      }
                    >
                      {train.isLastTrain && (
                        <span className="last-train-tag">ÚLTIMO TREN</span>
                      )}
                      <SideTrainIcon />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Leyenda simplificada: solo Tren en servicio y Último tren */}
        <footer className="bottom-bar">
          <div className="legend-box">
            <strong>Para que te guies:</strong>
            <span className="legend-pill">
              <i className="swatch regular" /> Tren en servicio
            </span>
            <span className="legend-pill">
              <i className="swatch ultimo" /> Último tren
            </span>
          </div>
          {/*
          <div className="info-box">
            <span className="info-icon">i</span>
            <span>La información se actualiza automáticamente cada segundo</span>
          </div>
          */} 
        </footer>
      </div>
    </div>
  );
}

export default App;
