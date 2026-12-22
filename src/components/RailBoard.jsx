import { SideTrainIcon } from "./icons/TrainIcons";

function TrackLane({ label, badgeClass, railClass, stations, selectedStationId, trains, destinationName }) {
  return (
    <div className="track-row">
      <div className={`track-direction-badge ${badgeClass}`}>{label}</div>
      <div className="track-line-container">
        <div className={`rail-bar ${railClass}`} />
        {stations.map((st) => (
          <span
            key={`${railClass}-${st.id}`}
            className={`station-node ${st.id === selectedStationId ? "current-node" : ""}`}
            style={{ left: `${st.positionPercent}%` }}
          />
        ))}
        {trains.map((train) => (
          <div
            key={train.id}
            className={`train-marker ${train.category}`}
            style={{ left: `${train.positionPercent}%` }}
            title={
              train.isLastTrain
                ? `Último tren hacia ${destinationName}`
                : `Tren en servicio hacia ${destinationName}`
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
  );
}

export default function RailBoard({ stations, selectedStationId, onSelectStation, trainsToBayovar, trainsToVes }) {
  return (
    <main className="board-card">
      <div className="board-scroll">
        <div className="rail-diagram">
          <div className="stations-row">
            {stations.map((st) => (
              <div
                key={st.id}
                className={`station-header-item ${st.id === selectedStationId ? "is-current" : ""}`}
                style={{ left: `${st.positionPercent}%` }}
              >
                <button type="button" className="station-name-tag" title={`Cambiar a estación ${st.name}`} onClick={() => onSelectStation(st.id)}>
                  {st.shortName}
                </button>
                <div className="station-guide-line" />
              </div>
            ))}
          </div>

          <TrackLane
            label="Vía hacia Villa El Salvador →"
            badgeClass="ves"
            railClass="ves-rail"
            stations={stations}
            trains={trainsToVes}
            destinationName="Villa El Salvador"
          />

          <TrackLane
            label="← Vía hacia Bayóvar"
            badgeClass="bay"
            railClass="bay-rail"
            stations={stations}
            trains={trainsToBayovar}
            destinationName="Bayóvar"
          />

          
        </div>
      </div>
    </main>
  );
}
