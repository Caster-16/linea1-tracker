import { useState } from "react";
import {
  STATIONS,
  CURRENT_STATION_ID,
  CURRENT_STATION,
  getRailSystemState,
} from "./data/linea1";
import { useClock } from "./hooks/useClock";
import Navbar from "./components/Navbar";
import StationHeader from "./components/StationHeader";
import LoveAssistant from "./components/LoveAssistant";
import TrainCounters from "./components/TrainCounters";
import RailBoard from "./components/RailBoard";
import FooterLegend from "./components/FooterLegend";
import "./App.css";

function App() {
  const { now, nowMinutes, formattedTime } = useClock();
  const [selectedStationId, setSelectedStationId] = useState(CURRENT_STATION_ID);

  const selectedStation =
    STATIONS.find((s) => s.id === selectedStationId) || CURRENT_STATION;

  const {
    activeTrains,
    remainingToBayovar,
    remainingToVes,
    isLastTrainActiveToVes,
    isLastTrainActiveToBayovar,
    nextDeparture,
  } = getRailSystemState(nowMinutes, selectedStationId);

  const trainsToBayovar = activeTrains.filter((t) => t.direction === "bayovar");
  const trainsToVes = activeTrains.filter((t) => t.direction === "ves");

  return (
    <div className="metro-app">
      <Navbar />

      <div className="content-wrapper">
        <StationHeader
          stationName={selectedStation.name}
          formattedTime={formattedTime}
          nextDeparture={nextDeparture}
        />

        <LoveAssistant now={now} nowMinutes={nowMinutes} />

        <TrainCounters
          remainingToBayovar={remainingToBayovar}
          remainingToVes={remainingToVes}
        />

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

        <RailBoard
          stations={STATIONS}
          selectedStationId={selectedStationId}
          onSelectStation={setSelectedStationId}
          trainsToBayovar={trainsToBayovar}
          trainsToVes={trainsToVes}
        />

        <FooterLegend />
      </div>
    </div>
  );
}

export default App;
