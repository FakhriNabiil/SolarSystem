import { useState } from "react";

export default function PropertyInfo({
  orbitSpeed,
  setOrbitSpeed,
  rotationSpeed,
  setRotationSpeed,
  showStars,
  setShowStars,
  selected,
  setSelected,
  setCamTarget,
}) {
  const [panelOpen, setPanelOpen] = useState(true);

  return (
    <>
      {/* === Toggle button untuk panel === */}
      <button
        onClick={() => setPanelOpen((p) => !p)}
        className={`absolute top-5 z-10 rounded-lg border border-purple-500 bg-purple-900/80 px-3 py-2 text-xs text-purple-200 transition-all duration-200 hover:bg-purple-800 ${
          panelOpen ? "right-75" : "right-5"
        }`}
      >
        {panelOpen ? "→ Tutup" : "☰ Properti"}
      </button>

      {/* === Panel Properti di kanan === */}
      {panelOpen && (
        <div className="absolute top-0 right-0 z-5 h-full w-70 overflow-y-auto border-l border-purple-500 bg-purple-950/80 p-5 text-white backdrop-blur-sm">
          <h3 className="mb-4 text-base font-semibold text-purple-200">
            ⚙️ Properti Simulasi
          </h3>

          <div className="mb-5">
            <label className="mb-1.5 block text-xs text-gray-300">
              Kecepatan Orbit: {orbitSpeed.toFixed(1)}x
            </label>
            <input
              type="range"
              min="0"
              max="5"
              step="0.1"
              value={orbitSpeed}
              onChange={(e) => setOrbitSpeed(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-xs text-gray-300">
              Kecepatan Rotasi: {rotationSpeed.toFixed(1)}x
            </label>
            <input
              type="range"
              min="0"
              max="5"
              step="0.1"
              value={rotationSpeed}
              onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>

          <div className="mb-5 flex items-center justify-between">
            <label className="text-xs text-gray-300">Tampilkan Bintang</label>
            <input
              type="checkbox"
              checked={showStars}
              onChange={(e) => setShowStars(e.target.checked)}
              className="accent-purple-500"
            />
          </div>

          <button
            onClick={() => {
              setOrbitSpeed(1);
              setRotationSpeed(1);
            }}
            className="w-full rounded-md border border-sky-800 bg-sky-900 px-3 py-2 text-xs text-purple-200 hover:bg-sky-800"
          >
            Reset Default
          </button>

          <button
            onClick={() => {
              setOrbitSpeed(0);
              setRotationSpeed(0);
            }}
            className="my-2 w-full rounded-md border border-sky-800 bg-sky-900 px-3 py-2 text-xs text-purple-200 hover:bg-sky-800"
          >
            REM
          </button>
        </div>
      )}

      {selected && (
        <div className="absolute bottom-0 left-1/2 w-full -translate-x-1/2 rounded-2xl border border-purple-500 bg-purple-900/60 px-6 py-4 text-center text-white">
          <h2 className="mb-2 text-xl font-bold">{selected.name}</h2>
          <p className="text-sm text-gray-300">{selected.info}</p>
          <button
            className="mt-3 rounded-md border border-sky-800 bg-sky-900 px-2 py-1 text-xs text-purple-200 hover:bg-sky-800"
            onClick={() => {
              setSelected(null);
              setCamTarget(null);
            }}
          >
            ✕ Tutup
          </button>
        </div>
      )}
    </>
  );
}