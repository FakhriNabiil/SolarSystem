import { useState } from "react";

export default function LandingPage({ onStart }) {
  const [leaving, setLeaving] = useState(false);

  const handleStart = () => {
    if (leaving) return;
    setLeaving(true);

    setTimeout(onStart, 100);
  };

  return (
    <div
      className={`absolute inset-0 z-40 flex flex-col items-center justify-center bg-linear-to-b from-black/85 via-[#04040f]/75 to-black/85 text-center transition-opacity duration-900 ease-in-out ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <p className="mb-3 text-xs tracking-[0.4em] text-purple-400 uppercase">
        Simulasi 3D
      </p>
      <h1 className="mb-4 bg-linear-to-r from-orange-300 via-purple-300 to-sky-300 bg-clip-text text-4xl font-bold text-transparent sm:text-6xl">
        Tata Surya
      </h1>
      <p className="mb-10 max-w-md px-6 text-sm leading-relaxed text-gray-300">
        Jelajahi kedelapan planet dalam simulasi 3D interaktif. Atur cahaya, kecepatan orbit, dan klik tiap planet untuk mendengar narasinya.
      </p>

      <button
        onClick={handleStart}
        className="group relative overflow-hidden rounded-full border border-purple-400 bg-purple-900/60 px-8 py-3 text-sm font-semibold tracking-wide text-purple-100 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-purple-700/70 hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.8)]"
      >
        🚀 Mulai Jelajahi
      </button>

      {leaving && (
        <p className="mt-6 animate-pulse text-[11px] tracking-widest text-purple-300/80 uppercase">
          memasuki tata surya...
        </p>
      )}

      <p className="absolute bottom-6 text-[10px] text-gray-500">
        Gunakan mouse untuk memutar & zoom kamera
      </p>
    </div>
  );
}