import { FrontTrainIcon } from "./icons/TrainIcons";

export default function StationHeader({ stationName, formattedTime , nextDeparture}) {
  return (
    <>
      <header className="station-pill">
        <FrontTrainIcon className="pill-icon" />
        <h1>Estación {stationName}</h1>
      </header>

      <div className="clock-pill" aria-label="Hora actual">
        {/*<span className="clock-icon"></span>*/}
        <span>{formattedTime}</span>
      </div>

       {nextDeparture && (
          <div className="next-departure-timer" role="status">
            <span>
              Próximo tren saldrá de V. Salvador : <strong>{nextDeparture.time}</strong>
            </span>
            <span className="timer-badge"> {nextDeparture.countdown}</span>
          </div>
        )}

    </>
  );
}
