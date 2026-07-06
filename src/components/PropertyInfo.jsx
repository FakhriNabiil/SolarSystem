import { useState } from "react";

export default function PropertyInfo({
  panelOpen,
  setPanelOpen,
  orbitSpeed,
  setOrbitSpeed,
  rotationSpeed,
  setRotationSpeed,
  showStars,
  setShowStars,
  ambientIntensity,
  setAmbientIntensity,
  sunIntensity,
  setSunIntensity,
  lightX,
  setLightX,
  lightY,
  setLightY,
  lightZ,
  setLightZ,
  selected,
  setSelected,
  setCamTarget,
  onClose,
  posXRef,
  posYRef,
  posZRef,
  rotYRef,
  polyCount,
  planetScales,
  setPlanetScales,
}) {
  const [leftPanelOpen, setLeftPanelOpen] = useState(false);

  const handleScaleChange = (axis, val) => {
    if (selected) {
      setPlanetScales((prev) => {
        const currentScale = prev[selected.name] || { x: 1, y: 1, z: 1 };
        return { ...prev, [selected.name]: { ...currentScale, [axis]: val } };
      });
    }
  };

  const handleResetScale = () => {
    if (selected) {
      setPlanetScales((prev) => ({ ...prev, [selected.name]: { x: 1, y: 1, z: 1 } }));
    }
  };

  const handleResetAll = () => {
    setOrbitSpeed(1);
    setRotationSpeed(1);
    setAmbientIntensity(0.1);
    setSunIntensity(15);
    setLightX(0);
    setLightY(0);
    setLightZ(0);
  };

  return (
    <>
      {/* === Toggle button untuk panel Kiri (Skala) === */}
      <button
        onClick={() => setLeftPanelOpen((p) => !p)}
        className="absolute top-5 left-5 z-20 rounded-lg border border-purple-500 bg-purple-900/80 px-3 py-2 text-xs text-purple-200 backdrop-blur-sm transition-all duration-200 hover:bg-purple-800"
      >
        {leftPanelOpen ? "✕ Tutup" : "☰ Skala"}
      </button>

      {/* === Panel Skala di kiri === */}
      {leftPanelOpen && (
        <div className="absolute top-0 left-0 z-5 h-full w-70 max-w-[85vw] overflow-y-auto border-r border-purple-500 bg-purple-950/80 p-5 pt-20 text-white backdrop-blur-sm">
          <h3 className="mb-4 text-base font-semibold text-purple-200">
            📏 Skala Planet
          </h3>
          
          {!selected ? (
            <p className="text-sm text-gray-400">Pilih planet terlebih dahulu untuk mengubah skalanya.</p>
          ) : (
            <>
              <p className="mb-4 text-sm text-purple-200 font-bold">{selected.name}</p>
              
              <div className="mb-5">
                <label className="mb-1.5 block text-xs text-gray-300">
                  Skala X: {(planetScales[selected.name]?.x || 1).toFixed(1)}x
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={planetScales[selected.name]?.x || 1}
                  onChange={(e) => handleScaleChange("x", parseFloat(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>

              <div className="mb-5">
                <label className="mb-1.5 block text-xs text-gray-300">
                  Skala Y: {(planetScales[selected.name]?.y || 1).toFixed(1)}x
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={planetScales[selected.name]?.y || 1}
                  onChange={(e) => handleScaleChange("y", parseFloat(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>

              <div className="mb-5">
                <label className="mb-1.5 block text-xs text-gray-300">
                  Skala Z: {(planetScales[selected.name]?.z || 1).toFixed(1)}x
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={planetScales[selected.name]?.z || 1}
                  onChange={(e) => handleScaleChange("z", parseFloat(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>

              <button
                onClick={handleResetScale}
                className="mt-2 w-full rounded-md border border-red-800 bg-red-900/60 px-3 py-2 text-xs text-red-200 hover:bg-red-800"
              >
                Reset Skala
              </button>
            </>
          )}
        </div>
      )}

      {/* === Toggle button untuk panel Kanan === */}
      <button
        onClick={() => setPanelOpen((p) => !p)}
        className="absolute top-5 right-5 z-20 rounded-lg border border-purple-500 bg-purple-900/80 px-3 py-2 text-xs text-purple-200 backdrop-blur-sm transition-all duration-200 hover:bg-purple-800"
      >
        {panelOpen ? "✕ Tutup" : "☰ Properti"}
      </button>

      {/* === Panel Properti di kanan === */}
      {panelOpen && (
        <div className="absolute top-0 right-0 z-5 h-full w-70 max-w-[85vw] overflow-y-auto border-l border-purple-500 bg-purple-950/80 p-5 pt-20 text-white backdrop-blur-sm">
          <h3 className="mb-4 text-base font-semibold text-purple-200">
            ⚙️ Properti Transformasi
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

          <hr className="my-4 border-purple-700/50" />

          {/* === Kontrol Pencahayaan (Phong Shading) === */}
          <h3 className="mb-1 text-base font-semibold text-purple-200">
            💡 Pencahayaan (Phong)
          </h3>
          <p className="mb-3 text-[10px] leading-snug text-gray-400">
            I = ka·Ia + kd·(L·N)·Id + ks·(R·V)ⁿ·Is
          </p>

          <div className="mb-5">
            <label className="mb-1.5 block text-xs text-gray-300">
              Ambient (ka·Ia): {ambientIntensity.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={ambientIntensity}
              onChange={(e) => setAmbientIntensity(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-xs text-gray-300">
              Intensitas Matahari (Id, Is): {sunIntensity.toFixed(0)}
            </label>
            <input
              type="range"
              min="0"
              max="40"
              step="1"
              value={sunIntensity}
              onChange={(e) => setSunIntensity(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>

          <p className="mb-1.5 text-xs text-gray-300">
            Posisi Sumber Cahaya (vektor L)
          </p>

          <div className="mb-3">
            <label className="mb-1 block text-[11px] text-gray-400">
              X: {lightX.toFixed(0)}
            </label>
            <input
              type="range"
              min="-20"
              max="20"
              step="1"
              value={lightX}
              onChange={(e) => setLightX(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>

          <div className="mb-3">
            <label className="mb-1 block text-[11px] text-gray-400">
              Y: {lightY.toFixed(0)}
            </label>
            <input
              type="range"
              min="-20"
              max="20"
              step="1"
              value={lightY}
              onChange={(e) => setLightY(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>

          <div className="mb-5">
            <label className="mb-1 block text-[11px] text-gray-400">
              Z: {lightZ.toFixed(0)}
            </label>
            <input
              type="range"
              min="-20"
              max="20"
              step="1"
              value={lightZ}
              onChange={(e) => setLightZ(parseFloat(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>

          <hr className="my-4 border-purple-700/50" />

          <button
            onClick={handleResetAll}
            className="mt-2 w-full rounded-md border border-red-800 bg-red-900/60 px-3 py-2 text-xs text-red-200 hover:bg-red-800"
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
            STOP
          </button>
        </div>
      )}

      {selected && (
         <div className="absolute inset-x-2 bottom-2 z-10 mx-auto w-auto max-w-xl rounded-2xl border border-purple-500 bg-purple-900/60 px-4 py-4 text-center text-white backdrop-blur-sm sm:inset-x-auto sm:left-1/2 sm:w-full sm:-translate-x-1/2 sm:px-6">
          <h2 className="mb-2 text-xl font-bold">{selected.name}</h2>
          <p className="text-sm text-gray-300">{selected.info}</p>

          {/* === Info Teknis Real-time ===
              Nilai di dalam <span ref={...}> ditulis langsung oleh
              LiveInfoUpdater (di dalam Canvas) tiap ~100ms, BUKAN lewat
              re-render React -- lihat LiveInfoUpdater.jsx untuk detail. */}
          <div className="mx-auto mt-3 grid max-w-sm grid-cols-2 gap-x-4 gap-y-1.5 rounded-lg border border-purple-700/40 bg-purple-950/50 px-4 py-2.5 text-left text-[11px] text-purple-200 sm:grid-cols-4">
            <div>
              <span className="text-gray-400">X:</span>{" "}
              <span ref={posXRef} className="font-mono">0.00</span>
            </div>
            <div>
              <span className="text-gray-400">Y:</span>{" "}
              <span ref={posYRef} className="font-mono">0.00</span>
            </div>
            <div>
              <span className="text-gray-400">Z:</span>{" "}
              <span ref={posZRef} className="font-mono">0.00</span>
            </div>
            <div>
              <span className="text-gray-400">Rotasi:</span>{" "}
              <span ref={rotYRef} className="font-mono">0.0°</span>
            </div>
            <div className="col-span-2 sm:col-span-4">
              <span className="text-gray-400">Poligon (segitiga):</span>{" "}
              <span className="font-mono">{polyCount}</span>
            </div>
          </div>

          <button
            className="mt-3 rounded-md border border-sky-800 bg-sky-900 px-2 py-1 text-xs text-purple-200 hover:bg-sky-800"
            onClick={onClose}
          >
            ✕ Tutup
          </button>
        </div>
      )}
    </>
  );
}
