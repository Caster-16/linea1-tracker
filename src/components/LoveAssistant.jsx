import { useState, useEffect, useRef } from "react";
import { getLastTrainLocation } from "../data/linea1";

// Hora de activación automática: 22:30 (10:30 PM)
const TRIGGER_HOUR = 22;
const TRIGGER_MINUTE = 30;
const FIVE_MINUTES_MS = 5 * 60 * 1000;
const DEFAULT_DIRECTION = "ves"; // Siempre hacia Villa El Salvador

export default function LoveAssistant({ now, nowMinutes }) {
  // Estados: "idle" | "ask_work" | "ask_near" | "tracking" | "boarded"
  const [step, setStep] = useState("idle");
  const [notifPermission, setNotifPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "denied"
  );
  const [lastMessage, setLastMessage] = useState("");
  const triggeredTodayRef = useRef(false);
  const nowMinutesRef = useRef(nowMinutes);

  // Mantener siempre actualizada la hora en minutos para el intervalo de 5 min
  useEffect(() => {
    nowMinutesRef.current = nowMinutes;
  }, [nowMinutes]);

    const [statusMsg, setStatusMsg] = useState("");

  // Sonido suave de aviso (funciona en celular tras tocar un botón)
  const playAlertSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
      // Ignorar si el navegador bloquea audio
    }
  };

  const requestNotificationPermission = async () => {
    // 1. Activar vibración y sonido de prueba para confirmar que respondió
    if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
    playAlertSound();

    // 2. Si el navegador móvil no soporta Notification (ej. iPhone en Safari normal)
    if (typeof Notification === "undefined") {
      setNotifPermission("granted"); // Oculta el botón y usa alerta en pantalla + sonido
      setStatusMsg("🔔 Avisos con sonido y vibración activados en esta pantalla.");
      return;
    }

    try {
      const result = await Notification.requestPermission();
      setNotifPermission(result);
      if (result === "granted") {
        setStatusMsg("✅ Notificaciones activadas.");
      } else if (result === "denied") {
        setStatusMsg("⚠️ El navegador bloqueó las notificaciones. Usaremos sonido y vibración.");
      }
    } catch {
      setStatusMsg("🔔 Avisos con sonido y vibración activados.");
    }
  };

    const sendNotification = async (title, body) => {
    setLastMessage(body);
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    playAlertSound();

    if (typeof Notification !== "undefined" && Notification.permission === "granted") {
      try {
        if ("serviceWorker" in navigator) {
          const registration = await navigator.serviceWorker.ready;
          await registration.showNotification(title, {
            body,
            vibrate: [200, 100, 200],
            tag: "ultimo-tren-linea1",
            renotify: true,
          });
          return;
        }
        new Notification(title, { body });
      } catch {
        // Si el navegador bloquea la notificación nativa, queda el aviso en pantalla + sonido
      }
    }
  };



  // 1. Disparador automático a las 22:30
  useEffect(() => {
    const h = now.getHours();
    const m = now.getMinutes();

    if (h === TRIGGER_HOUR && m === TRIGGER_MINUTE && !triggeredTodayRef.current) {
      triggeredTodayRef.current = true;
      setStep("ask_work");
      sendNotification("Metro de Lima ❤️", "¿Ya saliste del trabajo, amor?");
    }

    if (h === 0 && m === 0) {
      triggeredTodayRef.current = false;
    }
  }, [now]);

  // 2. Notificación repetitiva cada 5 minutos hacia Villa El Salvador
  useEffect(() => {
    if (step !== "tracking") return;

    const notifyTrainPosition = () => {
      const stationName = getLastTrainLocation(nowMinutesRef.current, DEFAULT_DIRECTION);
      const msg = `El último tren hacia Villa El Salvador se encuentra en: ${stationName}`;
      sendNotification("Último tren - Línea 1 🚆", msg);
    };

    notifyTrainPosition();
    const interval = setInterval(notifyTrainPosition, FIVE_MINUTES_MS);
    return () => clearInterval(interval);
  }, [step]);

  const currentLastTrainStation = getLastTrainLocation(nowMinutes, DEFAULT_DIRECTION);

  return (
    <div className="assistant-wrapper">
        {notifPermission !== "granted" && (
        {/*
        <div className="assistant-toolbar">
          <button className="btn-soft" onClick={requestNotificationPermission}>
            🔔 Activar notificaciones
          </button>
          {statusMsg && <p className="assistant-sub">{statusMsg}</p>}
        </div>*/}
      )}


      {/* Paso 1: Pregunta de salida del trabajo */}
      {step === "ask_work" && (
        <div className="assistant-card">
          <p className="assistant-question">❤️ ¿Ya saliste del trabajo, amor?</p>
          <div className="assistant-actions">
            <button className="btn-primary" onClick={() => setStep("ask_near")}>
              Sí, ya salí
            </button>
            <button className="btn-secondary" onClick={() => setStep("idle")}>
              Todavía no
            </button>
          </div>
        </div>
      )}

      {/* Paso 2: Pregunta si está cerca de la estación (directo hacia Villa El Salvador) */}
      {step === "ask_near" && (
        <div className="assistant-card">
          <p className="assistant-question">
            🚉 ¿Ya te encuentras cerca de la estación?
          </p>
          <div className="assistant-actions">
            <button className="btn-primary" onClick={() => setStep("tracking")}>
              Sí, ya estoy cerca
            </button>
          </div>
        </div>
      )}

      {/* Paso 3: Seguimiento activo cada 5 minutos */}
      {step === "tracking" && (
        <div className="assistant-card tracking">
          <p className="assistant-question">
            🚆 El último tren hacia Villa El Salvador se encuentra en:{" "}
            <strong>{currentLastTrainStation}</strong>
          </p>
          <p className="assistant-sub">
            {lastMessage || "Enviando actualización cada 5 minutos..."}
          </p>
          <div className="assistant-actions">
            <button
              className="btn-success"
              onClick={() => {
                setStep("boarded");
                sendNotification("¡Buen viaje! ❤️", "Confirmado: ya subiste al último tren.");
              }}
            >
              ✅ Ya me subí al último tren
            </button>
          </div>
        </div>
      )}

      {/* Paso 4: Confirmación final */}
      {step === "boarded" && (
        <div className="assistant-card boarded">
          <p className="assistant-question">
            ✅ ¡Genial! Notificaciones detenidas. ¡Buen regreso a casa, amor! ❤️
          </p>
          <button className="btn-secondary" onClick={() => setStep("idle")}>
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
}
