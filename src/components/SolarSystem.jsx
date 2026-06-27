import { useState, useRef } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import Sun from "./Sun";
import Planet from "./Planet";
import { planetsData } from "../data/planets";
import PropertyInfo from "./PropertiInfo";

function CameraController({ target, hasSelected }) {
  const { camera } = useThree();

  useFrame(() => {
    if (target && target.current) {

        const planet = target.current.position;

        // Kamera mendekat ke planet
        const desiredPos = new THREE.Vector3(
            planet.x + 4,
            planet.y + 1,
            planet.z + 1
        );
        camera.position.lerp(desiredPos, 0.05);

        // Kamera menatap planet
        camera.lookAt(planet.x, planet.y, planet.z);
    }
  });

  return null;
}

export default function SolarSystem() {
  const [selected, setSelected] = useState(null);
  const [camTarget, setCamTarget] = useState(null);
  
  // === Property panel state ===
  const [orbitSpeed, setOrbitSpeed] = useState(1);
  const [rotationSpeed, setRotationSpeed] = useState(1);
  const [showStars, setShowStars] = useState(true);

  const handlePlanetClick = (data, ref) => {
    setSelected(data);
    setCamTarget(ref);
  };

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black">
      <Canvas
        className="w-full h-full"
        camera={{ position: [0, 20, 40], fov: 60 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#000010"]} />
        <ambientLight intensity={0.1} />
        {showStars && <Stars radius={200} depth={60} count={5000} factor={4} />}
        <Sun />
        {planetsData.map((planet) => (
          <Planet
            key={planet.name}
            data={planet}
            onClick={handlePlanetClick}
            orbitSpeedMultiplier={orbitSpeed}
            rotationSpeedMultiplier={rotationSpeed}
          />
        ))}
        <OrbitControls enablePan={false} enabled={!selected} />
        <CameraController target={camTarget} hasSelected={!!selected} />
      </Canvas>

      <PropertyInfo
        orbitSpeed={orbitSpeed}
        setOrbitSpeed={setOrbitSpeed}
        rotationSpeed={rotationSpeed}
        setRotationSpeed={setRotationSpeed}
        showStars={showStars}
        setShowStars={setShowStars}
        selected={selected}
        setSelected={setSelected}
        setCamTarget={setCamTarget}
      />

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
    </div>
  );
}