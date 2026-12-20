export const CURRENT_STATION_ID = "atocongo";
export const TOTAL_TRIP_MINUTES = 54;

// Orden invertido: Bayóvar (izquierda, 0%) -> Villa El Salvador (derecha, 100%)
const RAW_STATIONS = [
  { id: "bayovar", name: "Bayóvar", shortName: "Bayóvar" },
  { id: "santa-rosa", name: "Santa Rosa", shortName: "Santa Rosa" },
  { id: "san-martin", name: "San Martín", shortName: "San Martín" },
  { id: "san-carlos", name: "San Carlos", shortName: "San Carlos" },
  { id: "los-postes", name: "Los Postes", shortName: "Los Postes" },
  { id: "los-jardines", name: "Los Jardines", shortName: "Los Jardines" },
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
const LONG_SEGMENTS = { 7: 3, 12: 3, 19: 3 };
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
  "05:30:00", "05:40:00", "05:50:00", "06:00:00", "06:09:00", "06:18:00",
  "06:27:00", "06:36:00", "06:45:00", "06:54:00", "07:03:00", "07:10:30",
  "07:18:00", "07:25:30", "07:33:00", "07:40:30", "07:48:00", "07:55:30",
  "08:03:00", "08:09:00", "08:15:00", "08:21:00", "08:27:00", "08:33:00",
  "08:39:00", "08:45:00", "08:51:00", "08:56:00", "09:01:00", "09:06:00",
  "09:11:00", "09:16:00", "09:21:00", "09:26:00", "09:31:00", "09:36:00",
  "09:41:00", "09:45:00", "09:49:00", "09:53:00", "09:57:00", "10:01:00",
  "10:05:00", "10:09:00", "10:13:00", "10:17:00", "10:21:00", "10:25:00",
  "10:29:00", "10:33:00", "10:37:00", "10:41:00", "10:45:00", "10:49:00",
  "10:53:00", "10:57:00", "11:01:00", "11:05:00", "11:09:00", "11:13:00",
  "11:17:00", "11:21:00", "11:25:00", "11:29:00", "11:33:00", "11:37:00",
  "11:41:00", "11:45:00", "11:49:00", "11:53:00", "11:57:00", "12:01:00",
  "12:05:00", "12:09:00", "12:13:00", "12:17:00", "12:21:00", "12:25:00",
  "12:29:00", "12:33:00", "12:37:00", "12:41:00", "12:45:00", "12:49:00",
  "12:53:00", "12:57:00", "13:01:00", "13:05:00", "13:09:00", "13:13:00",
  "13:17:00", "13:21:00", "13:25:00", "13:29:00", "13:33:00", "13:37:00",
  "13:41:00", "13:45:00", "13:49:00", "13:53:00", "13:57:00", "14:01:00",
  "14:05:00", "14:09:00", "14:13:00", "14:17:00", "14:21:00", "14:25:00",
  "14:29:00", "14:33:00", "14:37:00", "14:41:00", "14:45:00", "14:49:00",
  "14:53:00", "14:57:00", "15:01:00", "15:05:00", "15:09:00", "15:13:00",
  "15:17:00", "15:21:00", "15:25:00", "15:29:00", "15:33:00", "15:37:00",
  "15:41:00", "15:45:00", "15:49:00", "15:53:00", "15:57:00", "16:01:00",
  "16:05:00", "16:09:00", "16:13:00", "16:17:00", "16:21:00", "16:25:00",
  "16:29:00", "16:33:00", "16:37:00", "16:41:00", "16:45:00", "16:49:00",
  "16:53:00", "16:57:00", "17:01:00", "17:05:00", "17:09:00", "17:13:00",
  "17:17:00", "17:21:00", "17:25:00", "17:29:00", "17:33:00", "17:37:00",
  "17:41:00", "17:45:00", "17:49:00", "17:53:00", "17:57:00", "18:01:00",
  "18:05:00", "18:09:00", "18:13:00", "18:17:00", "18:21:00", "18:25:00",
  "18:29:00", "18:33:00", "18:37:00", "18:41:00", "18:45:00", "18:49:00",
  "18:53:00", "18:57:00", "19:01:00", "19:05:00", "19:09:00", "19:13:00",
  "19:17:30", "19:22:00", "19:26:30", "19:31:00", "19:35:30", "19:40:00",
  "19:44:30", "19:49:00", "19:54:20", "19:59:40", "20:05:00", "20:10:20",
  "20:15:40", "20:21:00", "20:26:20", "20:31:40", "20:37:00", "20:42:20",
  "20:47:40", "20:53:00", "20:58:20", "21:03:40", "21:09:00", "21:14:20",
  "21:19:40", "21:25:00", "21:30:20", "21:35:40", "21:41:00", "21:46:20",
  "21:53:10", "22:00:00",
];

export const DEPARTURE_MINUTES = DEPARTURE_TIMES.map((timeStr) => {
  const [h, m, s] = timeStr.split(":").map(Number);
  return h * 60 + m + s / 60;
});

export function getRailSystemState(nowMinutes) {
  const activeTrains = [];
  const lastIndex = DEPARTURE_MINUTES.length - 1;

  const travelToCurrentFromBAY = CURRENT_STATION.cumulativeMinutes;
  const travelToCurrentFromVES = TOTAL_TRIP_MINUTES - CURRENT_STATION.cumulativeMinutes;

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

      // Hacia Villa El Salvador: sale de Bayóvar (0% izq) -> llega a VES (100% der)
      activeTrains.push({
        id: `VES-${idx}`,
        direction: "ves",
        category,
        isLastTrain,
        positionPercent: (elapsed / TOTAL_TRIP_MINUTES) * 100,
      });

      // Hacia Bayóvar: sale de VES (100% der) -> llega a Bayóvar (0% izq)
      activeTrains.push({
        id: `BAY-${idx}`,
        direction: "bayovar",
        category,
        isLastTrain,
        positionPercent: ((TOTAL_TRIP_MINUTES - elapsed) / TOTAL_TRIP_MINUTES) * 100,
      });
    }
  });

  const remainingToVes = DEPARTURE_MINUTES.filter(
    (dep) => dep + travelToCurrentFromBAY > nowMinutes
  ).length;

  const remainingToBayovar = DEPARTURE_MINUTES.filter(
    (dep) => dep + travelToCurrentFromVES > nowMinutes
  ).length;

  return {
    activeTrains,
    remainingToBayovar,
    remainingToVes,
    isLastTrainActiveToVes,
    isLastTrainActiveToBayovar,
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