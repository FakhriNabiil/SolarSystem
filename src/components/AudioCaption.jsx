import { useEffect, useRef, useState } from "react";
import { speakText, stopSpeaking } from "../utils/speak";

/**
 * Caption + suara. Tiga mode:
 * 1. `src` diisi   -> putar file audio asli.
 * 2. `speak` true  -> baca `text` otomatis pakai Web Speech API (TTS).
 * 3. keduanya kosong -> dummy waveform tanpa suara.
 *
 * Posisi tetap di tepi (top-center / bottom-left) agar tidak menutupi planet.
 */
export default function AudioCaption({
  icon = "🔊",
  text,
  src,
  speak = false,
  duration = 3000,
  position = "top",
  onDone,
}) {
  const [visible, setVisible] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    setVisible(true);
    let hideTimer, unmountTimer;
    let isActive = true;

    if (src && audioRef.current) {
        const audioEl = audioRef.current;
        audioEl.currentTime = 0;
        audioEl.play().catch((err) => console.warn("Gagal play audio:", err));

        const handleEnded = () => {
        if (!isActive) return;
        setVisible(false);
        unmountTimer = setTimeout(() => onDone?.(), 500);
        };
        audioEl.addEventListener("ended", handleEnded);
        return () => {
        isActive = false;
        audioEl.removeEventListener("ended", handleEnded);
        clearTimeout(unmountTimer);
        };
    } else if (speak && text) {
        speakText(text, {
        lang: "id-ID",
        rate: 1,
        onEnd: () => {
            if (!isActive) return;
            setVisible(false);
            unmountTimer = setTimeout(() => onDone?.(), 500);
        },
        });
        return () => {
        isActive = false;
        stopSpeaking();
        clearTimeout(unmountTimer);
        };
    } else {
        hideTimer = setTimeout(() => setVisible(false), duration);
        unmountTimer = setTimeout(() => onDone?.(), duration + 500);
        return () => {
        isActive = false;
        clearTimeout(hideTimer);
        clearTimeout(unmountTimer);
        };
    }
    }, [text, src, speak, duration]);

  const posClass =
    position === "top"
      ? "top-15 left-1/2 w-[90vw] max-w-xs -translate-x-1/2 sm:w-auto"
      : "bottom-30 left-6 max-w-[80vw] sm:max-w-xs";

  return (
    <div
      className={`pointer-events-none absolute z-30 ${posClass} rounded-2xl border border-purple-500/50 bg-black/70 px-4 py-2 backdrop-blur-sm transition-all duration-500 ${
        visible ? "opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {src && <audio ref={audioRef} src={src} preload="auto" />}
      <div className="flex items-center gap-2">
        <span className="text-sm">{icon}</span>
        <div className="flex items-end gap-0.5">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-0.75 animate-[bounce_0.9s_ease-in-out_infinite] rounded-full bg-purple-300"
              style={{ height: "10px", animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
        <p className="text-[11px] text-purple-100 italic">{text}</p>
      </div>
    </div>
  );
}