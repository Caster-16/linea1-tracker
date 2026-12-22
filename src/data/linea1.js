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

export const DEPARTURE_TIMES = [
  "05:00:00", "05:10:00", "05:20:00", "05:30:00", "05:40:00", "05:50:00",
  "05:54:00", "05:58:00", "06:02:00", "06:06:00", "06:10:00", "06:14:00",
  "06:17:00", "06:20:00", "06:23:00", "06:26:00", "06:29:00", "06:32:00",
  "06:35:00", "06:38:00", "06:41:00", "06:44:00", "06:47:00", "06:50:00",
  "06:53:00", "06:56:00", "06:59:00", "07:02:00", "07:05:00", "07:08:00",
  "07:11:00", "07:14:00", "07:17:00", "07:20:00", "07:23:00", "07:26:00",
  "07:29:00", "07:32:00", "07:35:00", "07:38:00", "07:41:00", "07:44:00",
  "07:47:00", "07:50:00", "07:53:00", "07:56:00", "07:59:00", "08:02:00",
  "08:05:00", "08:08:00", "08:11:00", "08:14:00", "08:17:00", "08:20:00",
  "08:23:00", "08:26:00", "08:29:00", "08:32:00", "08:35:00", "08:38:00",
  "08:41:00", "08:44:00", "08:47:00", "08:50:00", "08:53:00", "08:56:00",
  "08:59:00", "09:02:30", "09:06:00", "09:09:30", "09:13:00", "09:16:30",
  "09:20:00", "09:23:30", "09:27:00", "09:30:30", "09:34:00", "09:37:30",
  "09:41:00", "09:44:30", "09:48:00", "09:51:30", "09:55:00", "09:58:30",
  "10:02:00", "10:05:30", "10:09:00", "10:12:30", "10:16:00", "10:19:30",
  "10:23:00", "10:26:30", "10:30:00", "10:33:30", "10:37:00", "10:40:30",
  "10:44:00", "10:47:30", "10:51:00", "10:54:30", "10:58:00", "11:02:00",
  "11:06:00", "11:10:00", "11:14:00", "11:18:00", "11:22:00", "11:26:00",
  "11:30:00", "11:34:00", "11:38:00", "11:42:00", "11:46:00", "11:50:00",
  "11:54:00", "11:58:00", "12:02:00", "12:06:00", "12:10:00", "12:14:00",
  "12:18:00", "12:22:00", "12:26:00", "12:30:00", "12:34:00", "12:38:00",
  "12:42:00", "12:46:00", "12:50:00", "12:54:00", "12:58:00", "13:02:00",
  "13:06:00", "13:10:00", "13:14:00", "13:18:00", "13:22:00", "13:26:00",
  "13:30:00", "13:34:00", "13:38:00", "13:42:00", "13:46:00", "13:50:00",
  "13:54:00", "13:58:00", "14:02:00", "14:06:00", "14:10:00", "14:14:00",
  "14:18:00", "14:22:00", "14:26:00", "14:30:00", "14:34:00", "14:38:00",
  "14:42:00", "14:46:00", "14:50:00", "14:54:00", "14:58:00", "15:02:00",
  "15:05:30", "15:09:00", "15:12:30", "15:16:00", "15:19:30", "15:23:00",
  "15:26:30", "15:30:00", "15:33:30", "15:37:00", "15:40:30", "15:44:00",
  "15:47:30", "15:51:00", "15:54:30", "15:58:00", "16:01:30", "16:05:00",
  "16:08:30", "16:12:00", "16:15:30", "16:19:00", "16:22:30", "16:26:00",
  "16:29:30", "16:33:00", "16:36:30", "16:40:00", "16:43:00", "16:46:00",
  "16:49:00", "16:52:00", "16:55:00", "16:58:00", "17:01:00", "17:04:00",
  "17:07:00", "17:10:00", "17:13:00", "17:16:00", "17:19:00", "17:22:00",
  "17:25:00", "17:28:00", "17:31:00", "17:34:00", "17:37:00", "17:40:00",
  "17:43:00", "17:46:00", "17:49:00", "17:52:00", "17:55:00", "17:58:00",
  "18:01:00", "18:04:00", "18:07:00", "18:10:00", "18:13:00", "18:16:00",
  "18:19:00", "18:22:00", "18:25:00", "18:28:00", "18:31:00", "18:34:00",
  "18:37:00", "18:40:00", "18:43:00", "18:46:00", "18:49:00", "18:52:00",
  "18:55:00", "18:58:00", "19:01:00", "19:04:00", "19:07:00", "19:10:00",
  "19:13:00", "19:16:00", "19:19:00", "19:22:00", "19:25:00", "19:28:00",
  "19:31:00", "19:34:00", "19:37:00", "19:40:00", "19:43:00", "19:46:00",
  "19:49:00", "19:52:00", "19:55:00", "19:58:00", "20:01:00", "20:04:30",
  "20:08:00", "20:11:30", "20:15:00", "20:18:30", "20:22:00", "20:25:30",
  "20:29:00", "20:32:30", "20:36:00", "20:39:30", "20:43:00", "20:46:30",
  "20:50:00", "20:53:30", "20:57:00", "21:00:30", "21:04:00", "21:07:30",
  "21:11:00", "21:14:30", "21:18:00", "21:21:30", "21:25:00", "21:28:30",
  "21:32:00", "21:35:30", "21:39:00", "21:42:30", "21:46:00", "21:49:30",
  "21:53:00", "21:56:30", "22:00:00",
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