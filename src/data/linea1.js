export const STATIONS = [
  "Villa El Salvador",   // 0
  "Parque Industrial",   // 1
  "Pumacahua",           // 2
  "Villa María",         // 3
  "María Auxiliadora",   // 4
  "San Juan",            // 5
  "Atocongo",            // 6
  "Jorge Chávez",        // 7
  "Ayacucho",            // 8
  "Cabitos",             // 9
  "Angamos",             // 10
  "San Borja Sur",       // 11
  "La Cultura",          // 12
  "Nicolás Arriola",     // 13
  "Gamarra",             // 14
  "Miguel Grau",         // 15
  "El Ángel",            // 16
  "Presbítero Maestro",  // 17
  "Caja de Agua",        // 18
  "Pirámide del Sol",    // 19
  "Los Jardines",        // 20
  "Los Postes",          // 21
  "San Carlos",          // 22
  "San Martín",          // 23
  "Santa Rosa",          // 24
  "Bayóvar",             // 25
];

export const TOTAL_TRIP_MINUTES = 54;

// Tramos de 3 minutos (índice de la estación donde inicia el tramo hacia el Norte)
// 5: San Juan <-> Atocongo
// 12: La Cultura <-> Nicolás Arriola
// 17: Presbítero Maestro <-> Caja de Agua
const LONG_SEGMENTS = {
  5: 3,
  12: 3,
  17: 3,
};

const totalSegments = STATIONS.length - 1; // 25 tramos
const longSegmentsCount = Object.keys(LONG_SEGMENTS).length;
const longSegmentsTotalTime = Object.values(LONG_SEGMENTS).reduce((a, b) => a + b, 0);
const defaultSegmentTime =
  (TOTAL_TRIP_MINUTES - longSegmentsTotalTime) / (totalSegments - longSegmentsCount); // ~2.045 min

// Tiempo de cada uno de los 25 tramos
export const SEGMENT_MINUTES = Array.from({ length: totalSegments }, (_, i) =>
  LONG_SEGMENTS[i] ?? defaultSegmentTime
);

// Tiempo acumulado desde Villa El Salvador (índice 0) hasta cada estación
export const CUMULATIVE_MINUTES = [0];
for (let i = 0; i < totalSegments; i++) {
  CUMULATIVE_MINUTES.push(CUMULATIVE_MINUTES[i] + SEGMENT_MINUTES[i]);
}

// 212 horarios exactos de salida (en espejo desde VES y BAY)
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

export function getDepartureMinutes() {
  return DEPARTURE_TIMES.map((timeStr) => {
    const [hours, minutes, seconds] = timeStr.split(":").map(Number);
    return hours * 60 + minutes + seconds / 60;
  });
}

// Tiempo exacto de viaje desde la terminal de salida hasta una estación
export function getTravelTimeToStation(stationIndex, direction) {
  if (direction === "norte") {
    return CUMULATIVE_MINUTES[stationIndex];
  }
  return TOTAL_TRIP_MINUTES - CUMULATIVE_MINUTES[stationIndex];
}

// Convierte minutos transcurridos en la posición exacta (0 a 25) respetando los tramos de 3 min
function getPositionFromElapsed(elapsed, direction) {
  const timeFromVES =
    direction === "norte" ? elapsed : TOTAL_TRIP_MINUTES - elapsed;

  if (timeFromVES <= 0) return 0;
  if (timeFromVES >= TOTAL_TRIP_MINUTES) return totalSegments;

  for (let i = 0; i < totalSegments; i++) {
    const start = CUMULATIVE_MINUTES[i];
    const end = CUMULATIVE_MINUTES[i + 1];
    if (timeFromVES >= start && timeFromVES <= end) {
      return i + (timeFromVES - start) / (end - start);
    }
  }
  return totalSegments;
}

export function getActiveTrains(nowMinutes, departures) {
  const trains = [];

  departures.forEach((dep, idx) => {
    const elapsed = nowMinutes - dep;
    if (elapsed >= 0 && elapsed <= TOTAL_TRIP_MINUTES) {
      trains.push({
        id: `N-${idx}`,
        direction: "norte",
        position: getPositionFromElapsed(elapsed, "norte"),
      });

      trains.push({
        id: `S-${idx}`,
        direction: "sur",
        position: getPositionFromElapsed(elapsed, "sur"),
      });
    }
  });

  return trains;
}
