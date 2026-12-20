import { useState, useEffect } from "react";
import {
  STATIONS,
  getDepartureMinutes,
  getActiveTrains,
  getTravelTimeToStation,
} from "./data/linea1";
import "./App.css";

function App() {
  const [now, setNow] = useState(new Date());
  const [selectedStation, setSelectedStation] = useState(12); // La Cultura por defecto

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nowMinutes =
    now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const departures = getDepartureMinutes();
  const activeTrains = getActiveTrains(nowMinutes, departures);

  const getNextTrainMinutes = (direction) => {
    const travelToStation = getTravelTimeToStation(selectedStation, direction);
    const nextDep = departures.find((dep) => dep + travelToStation >= nowMinutes);
    if (nextDep === undefined) return null;
    return Math.ceil(nextDep + travelToStation - nowMinutes);
  };

  const nextNorte = getNextTrainMinutes("norte");
  const nextSur = getNextTrainMinutes("sur");

  return (
    <div className="app-container">
      <header className="header">
        <h1>Línea 1 en Vivo</h1>
        <p className="clock">
          {now.toLocaleTimeString("es-PE", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })}
        </p>
      </header>

      <section className="info-card">
        <h2>Estación: {STATIONS[selectedStation]}</h2>
        <div className="arrivals">
          <div className="arrival-box norte">
            <span>Hacia Bayóvar (Norte)</span>
            <strong>
              {nextNorte !== null ? `En ${nextNorte} min` : "Fuera de horario"}
            </strong>
          </div>
          <div className="arrival-box sur">
            <span>Hacia Villa El Salvador (Sur)</span>
            <strong>
              {nextSur !== null ? `En ${nextSur} min` : "Fuera de horario"}
            </strong>
          </div>
        </div>
      </section>

      <main className="track-container">
        <div className="track-line">
          {STATIONS.map((name, index) => (
            <div
              key={name}
              className={`station-row ${selectedStation === index ? "selected" : ""}`}
              onClick={() => setSelectedStation(index)}
            >
              <span className="station-dot" />
              <span className="station-name">{name}</span>
            </div>
          ))}

          {activeTrains.map((train) => {
            const topPercent = (train.position / (STATIONS.length - 1)) * 100;
            return (
              <div
                key={train.id}
                className={`train-marker ${train.direction}`}
                style={{ top: `${topPercent}%` }}
                title={`Tren rumbo ${train.direction}`}
              >
                {train.direction === "norte" ? "▼" : "▲"}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;
