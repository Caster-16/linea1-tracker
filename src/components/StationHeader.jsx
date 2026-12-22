import { FrontTrainIcon } from "./icons/TrainIcons";

export default function StationHeader({ stationName, formattedTime }) {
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
    </>
  );
}
