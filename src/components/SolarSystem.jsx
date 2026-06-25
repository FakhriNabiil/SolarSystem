import { useState, useRef } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import Sun from "./Sun";
import Planet from "./Planet";
import { planetsData } from "../data/planets";

function CameraController({ target, hasSelected }) {
  const { camera } = useThree();

  useFrame(() => {
    if (target && target.current) {
        // if(!target || !target.current) return;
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

  const handlePlanetClick = (data, ref) => {
    setSelected(data);
    setCamTarget(ref);
  };

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#000", position: "fixed", top: 0, left: 0 }}>
      <Canvas
        style={{ width: "100%", height: "100%" }}
        camera={{ position: [0, 20, 40], fov: 60 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#000010"]} />
        <ambientLight intensity={0.1} />
        <Stars radius={200} depth={60} count={5000} factor={4} />
        <Sun />
        {planetsData.map((planet) => (
          <Planet key={planet.name} data={planet} onClick={handlePlanetClick} />
        ))}
        <OrbitControls enablePan={false} enabled={!selected} />
        <CameraController target={camTarget} hasSelected={!!selected} />
      </Canvas>

      {selected && (
        <div style={{
          position: "absolute", bottom: "70px", left: "50%", transform: "translateX(-50%)",
          background: "#3B0270", border: "1px solid #6F00FF", opacity: 0.6,
          color: "white", borderRadius: "16px", padding: "16px 24px", width: "300px", textAlign: "center"
        }}>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "8px" }}>{selected.name}</h2>
          <p style={{ fontSize: "14px", color: "#ccc" }}>{selected.info}</p>
          <button
            style={{ marginTop: "12px", fontSize: "12px", color: "#E9B3FB", background: "#234C6A", border: "1px solid #234C6A", cursor: "pointer" }}
            onClick={() => {setSelected(null); setCamTarget(null);}}
          >
            ✕ Tutup
          </button>
        </div>
      )}
    </div>
  );
}