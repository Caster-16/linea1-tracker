export const CURRENT_STATION_ID = "atocongo";
export const TOTAL_TRIP_MINUTES = 54;

// Orden invertido: Bayóvar (izquierda, 0%) -> Villa El Salvador (derecha, 100%)
const RAW_STATIONS = [
  { id: "bayovar", name: "Bayóvar", shortName: "Bayóvar" },
  { id: "santa-rosa", name: "Santa Rosa", shortName: "Santa Rosa" },
  { id: "san-martin", name: "San Martín", shortName: "San Martín" },
  { id: "san-carlos", name: "San Carlos", shortName: "San Carlos" },
  { id: "los-postes", name: "Los Postes", shortName: "Los Postes" },
  { id: "los-jardines", name: "Los Jardines", shortName: "Jardines" },
  { id: "piramide", name: "Pirámide del Sol", shortName: "Pirámide" },
  { id: "caja-de-agua", name: "Caja de Agua", shortName: "Caja de Agua" },
  { id: "presbitero", name: "Presbítero Maestro", shortName: "Presbítero" },
  { id: "el-angel", name: "El Ángel", shortName: "El Ángel" },
  { id: "miguel-grau", name: "Miguel Grau", shortName: "M. Grau" },
  { id: "gamarra", name: "Gamarra", shortName: "Gamarra" },
  { id: "nicolas-arriola", name: "Nicolás Arriola", shortName: "N. Arriola" },
  { id: "la-cultura", name: "La Cultura", shortName: "La Cultura" },
  { id: "san-borja-sur", name: "San Borja Sur", shortName: "S. Borja Sur" },
  { id: "angamos", name: "Angamos", shortName: "Angamos" },
  { id: "cabitos", name: "Cabitos", shortName: "Cabitos" },
  { id: "ayacucho", name: "Ayacucho", shortName: "Ayacucho" },
  { id: "jorge-chavez", name: "Jorge Chávez", shortName: "J. Chávez" },
  { id: "atocongo", name: "Atocongo", shortName: "Atocongo" },
  { id: "san-juan", name: "San Juan", shortName: "San Juan" },
  { id: "maria-auxiliadora", name: "María Auxiliadora", shortName: "M. Auxiliadora" },
  { id: "villa-maria", name: "Villa María", shortName: "Villa María" },
  { id: "pumacahua", name: "Pumacahua", shortName: "Pumacahua" },
  { id: "parque-industrial", name: "Parque Industrial", shortName: "P. Industrial" },
  { id: "ves", name: "Villa El Salvador", shortName: "V. El Salvador" },
];

// Tramos de 3 min en orden Bayóvar -> VES:
// 7: Caja de Agua <-> Presbítero Maestro
// 12: Nicolás Arriola <-> La Cultura
// 19: Atocongo <-> San Juan
const LONG_SEGMENTS = { 7: 3, 12: 3, 19: 3, 22: 2 + 35 / 60 };
const totalSegments = RAW_STATIONS.length - 1;
const longTotal = Object.values(LONG_SEGMENTS).reduce((a, b) => a + b, 0);
const defaultSegment =
  (TOTAL_TRIP_MINUTES - longTotal) / (totalSegments - Object.keys(LONG_SEGMENTS).length);

let acc = 0;
export const STATIONS = RAW_STATIONS.map((station, index) => {
  if (index > 0) acc += LONG_SEGMENTS[index - 1] ?? defaultSegment;
  return {
    ...station,
    index,
    cumulativeMinutes: acc, // Tiempo acumulado desde Bayóvar (izquierda)
    positionPercent: (acc / TOTAL_TRIP_MINUTES) * 100,
    isCurrent: station.id === CURRENT_STATION_ID,
  };
});

export const CURRENT_STATION = STATIONS.find((s) => s.isCurrent) || STATIONS[19];

// Itinerario oficial Sábado 26.12 (297 carreras espejo por sentido)
export const DEPARTURE_TIMES = [
  "05:00:00", "05:08:00", "05:16:00", "05:24:00", "05:32:00", "05:40:00",
  "05:48:00", "05:56:00", "06:01:30", "06:07:00", "06:12:30", "06:18:00",
  "06:23:30", "06:29:00", "06:34:30", "06:38:00", "06:41:30", "06:45:00",
  "06:48:30", "06:52:00", "06:55:30", "06:59:00", "07:02:30", "07:06:00",
  "07:09:30", "07:13:00", "07:16:30", "07:20:00", "07:23:30", "07:27:00",
  "07:30:30", "07:34:00", "07:37:30", "07:41:00", "07:44:30", "07:48:00",
  "07:51:30", "07:55:00", "07:58:30", "08:02:00", "08:05:30", "08:09:00",
  "08:12:30", "08:16:00", "08:19:30", "08:23:00", "08:26:30", "08:30:00",
  "08:33:30", "08:37:00", "08:40:30", "08:44:00", "08:47:30", "08:51:00",
  "08:54:30", "08:58:00", "09:01:30", "09:05:00", "09:08:30", "09:12:00",
  "09:15:30", "09:19:00", "09:22:30", "09:26:00", "09:29:30", "09:33:00",
  "09:36:30", "09:40:00", "09:43:30", "09:47:00", "09:50:30", "09:54:00",
  "09:57:30", "10:01:00", "10:04:30", "10:08:00", "10:11:30", "10:15:00",
  "10:18:30", "10:22:00", "10:25:30", "10:29:00", "10:32:30", "10:36:00",
  "10:39:30", "10:43:00", "10:46:30", "10:50:00", "10:53:30", "10:57:00",
  "11:00:30", "11:04:00", "11:07:30", "11:11:00", "11:14:30", "11:18:00",
  "11:21:30", "11:25:00", "11:28:30", "11:32:00", "11:35:30", "11:39:00",
  "11:42:30", "11:46:00", "11:49:30", "11:53:00", "11:56:30", "12:00:00",
  "12:03:30", "12:07:00", "12:10:30", "12:14:00", "12:17:30", "12:21:00",
  "12:24:30", "12:28:00", "12:31:30", "12:35:00", "12:38:30", "12:42:00",
  "12:45:30", "12:48:30", "12:51:30", "12:54:30", "12:57:30", "13:00:30",
  "13:03:30", "13:06:30", "13:09:30", "13:12:30", "13:15:30", "13:18:30",
  "13:21:30", "13:24:30", "13:27:30", "13:30:30", "13:33:30", "13:36:30",
  "13:39:30", "13:42:30", "13:45:30", "13:48:30", "13:51:30", "13:54:30",
  "13:57:30", "14:00:30", "14:03:30", "14:06:30", "14:09:30", "14:12:30",
  "14:15:30", "14:18:30", "14:21:30", "14:24:30", "14:27:30", "14:30:30",
  "14:33:30", "14:36:30", "14:39:30", "14:42:30", "14:45:30", "14:48:30",
  "14:51:30", "14:54:30", "14:57:30", "15:00:30", "15:03:30", "15:06:30",
  "15:09:30", "15:12:30", "15:15:30", "15:18:30", "15:21:30", "15:24:30",
  "15:27:30", "15:30:30", "15:33:30", "15:36:30", "15:39:30", "15:42:30",
  "15:45:30", "15:48:30", "15:51:30", "15:54:30", "15:57:30", "16:00:30",
  "16:03:30", "16:06:30", "16:09:30", "16:12:30", "16:15:30", "16:18:30",
  "16:21:30", "16:24:30", "16:27:30", "16:30:30", "16:33:30", "16:36:30",
  "16:39:30", "16:42:30", "16:45:30", "16:48:30", "16:51:30", "16:54:30",
  "16:57:30", "17:00:30", "17:03:30", "17:06:30", "17:09:30", "17:12:30",
  "17:15:30", "17:18:30", "17:21:30", "17:24:30", "17:27:30", "17:30:30",
  "17:33:30", "17:36:30", "17:39:30", "17:42:30", "17:45:30", "17:48:30",
  "17:51:30", "17:54:30", "17:57:30", "18:00:30", "18:03:30", "18:06:30",
  "18:09:30", "18:12:30", "18:15:30", "18:18:30", "18:21:30", "18:24:30",
  "18:27:30", "18:30:30", "18:33:30", "18:36:30", "18:39:30", "18:42:30",
  "18:45:30", "18:48:30", "18:51:30", "18:54:30", "18:57:30", "19:00:30",
  "19:03:30", "19:06:30", "19:09:30", "19:12:30", "19:15:30", "19:19:00",
  "19:22:30", "19:26:00", "19:29:30", "19:33:00", "19:36:30", "19:40:00",
  "19:43:30", "19:47:00", "19:50:30", "19:54:00", "19:57:30", "20:01:00",
  "20:04:30", "20:08:00", "20:11:30", "20:15:00", "20:18:30", "20:22:00",
  "20:25:30", "20:29:00", "20:32:30", "20:36:00", "20:39:30", "20:43:00",
  "20:46:30", "20:50:00", "20:53:30", "20:57:00", "21:00:30", "21:04:00",
  "21:07:30", "21:11:00", "21:14:30", "21:18:00", "21:21:30", "21:25:00",
  "21:28:30", "21:32:00", "21:36:00", "21:40:00", "21:44:00", "21:48:00",
  "21:52:00", "21:56:00", "22:00:00",
];

export const DEPARTURE_MINUTES = DEPARTURE_TIMES.map((timeStr) => {
  const [h, m, s] = timeStr.split(":").map(Number);
  return h * 60 + m + s / 60;
});

export function getRailSystemState(nowMinutes, stationId = CURRENT_STATION_ID) {
  const activeTrains = [];
  const lastIndex = DEPARTURE_MINUTES.length - 1;

  const selectedStation =
    STATIONS.find((s) => s.id === stationId) || CURRENT_STATION;

  const travelToCurrentFromBAY = selectedStation.cumulativeMinutes;
  const travelToCurrentFromVES =
    TOTAL_TRIP_MINUTES - selectedStation.cumulativeMinutes;

  let isLastTrainActiveToVes = false;
  let isLastTrainActiveToBayovar = false;

  DEPARTURE_MINUTES.forEach((dep, idx) => {
    const elapsed = nowMinutes - dep;
    if (elapsed >= 0 && elapsed <= TOTAL_TRIP_MINUTES) {
      const isLastTrain = idx === lastIndex;
      const category = isLastTrain ? "ultimo" : "regular";

      if (isLastTrain) {
        isLastTrainActiveToBayovar = true;
        isLastTrainActiveToVes = true;
      }

      activeTrains.push({
        id: `VES-${idx}`,
        direction: "ves",
        category,
        isLastTrain,
        positionPercent: (elapsed / TOTAL_TRIP_MINUTES) * 100,
      });

      activeTrains.push({
        id: `BAY-${idx}`,
        direction: "bayovar",
        category,
        isLastTrain,
        positionPercent:
          ((TOTAL_TRIP_MINUTES - elapsed) / TOTAL_TRIP_MINUTES) * 100,
      });
    }
  });

  const remainingToVes = DEPARTURE_MINUTES.filter(
    (dep) => dep + travelToCurrentFromBAY > nowMinutes
  ).length;

  const remainingToBayovar = DEPARTURE_MINUTES.filter(
    (dep) => dep + travelToCurrentFromVES > nowMinutes
  ).length;

  // Próxima salida desde terminal (si ya pasó 22:00, apunta a 05:00 del día siguiente)
  const nextDepIndex = DEPARTURE_MINUTES.findIndex((dep) => dep > nowMinutes);
  let nextDepartureTime;
  let diffMinutes;

  if (nextDepIndex !== -1) {
    nextDepartureTime = DEPARTURE_TIMES[nextDepIndex];
    diffMinutes = DEPARTURE_MINUTES[nextDepIndex] - nowMinutes;
  } else {
    nextDepartureTime = DEPARTURE_TIMES[0]; // "05:00:00"
    diffMinutes = 24 * 60 - nowMinutes + DEPARTURE_MINUTES[0];
  }

  const totalSeconds = Math.max(0, Math.ceil(diffMinutes * 60));
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const pad = (n) => String(n).padStart(2, "0");
  const countdown =
    hrs > 0
      ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
      : `${pad(mins)}:${pad(secs)}`;

  const nextDeparture = {
    time: nextDepartureTime,
    countdown,
  };



  return {
    activeTrains,
    remainingToBayovar,
    remainingToVes,
    isLastTrainActiveToVes,
    isLastTrainActiveToBayovar,
    nextDeparture,
  };
}

// Devuelve el nombre de la estación más cercana donde se encuentra el último tren
export function getLastTrainLocation(nowMinutes, direction = "bayovar") {
  const lastDep = DEPARTURE_MINUTES[DEPARTURE_MINUTES.length - 1]; // 22:00:00
  const elapsed = nowMinutes - lastDep;

  if (elapsed < 0) return "Estación terminal (aún no sale)";
  if (elapsed > TOTAL_TRIP_MINUTES) return "Fin de recorrido (ya llegó a terminal)";

  const posPercent =
    direction === "ves"
      ? (elapsed / TOTAL_TRIP_MINUTES) * 100
      : ((TOTAL_TRIP_MINUTES - elapsed) / TOTAL_TRIP_MINUTES) * 100;

  // Buscar la estación más cercana a posPercent
  let closest = STATIONS[0];
  let minDiff = Math.abs(STATIONS[0].positionPercent - posPercent);

  for (const st of STATIONS) {
    const diff = Math.abs(st.positionPercent - posPercent);
    if (diff < minDiff) {
      minDiff = diff;
      closest = st;
    }
  }

  return closest.name;
}