import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import SaturnRing from "./SaturnRing.jsx";

export default function Planet({ data, onClick, orbitSpeedMultiplier = 1, rotationSpeedMultiplier = 1 }) {
  const orbitRef = useRef();
  const angle = useRef(Math.random() * Math.PI * 2);
  const texture = useTexture(data.texture);

  const isSaturn = data.name?.toLowerCase().includes("saturn");

  useFrame(() => {
    angle.current += data.speed * orbitSpeedMultiplier;
    orbitRef.current.position.x = Math.cos(angle.current) * data.distance;
    orbitRef.current.position.z = Math.sin(angle.current) * data.distance;
    orbitRef.current.rotation.y += 0.005 * rotationSpeedMultiplier;
  });

  return (
    <>
      {/* Orbit ring (jalur orbit) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[data.distance - 0.03, data.distance + 0.03, 128]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>

      {/* Planet */}
      <mesh ref={orbitRef} onClick={(e) => { e.stopPropagation(); onClick(data, orbitRef); }}>
        <sphereGeometry args={[data.radius, 32, 32]} />
        <meshStandardMaterial map={texture} />

        <mesh>
          <sphereGeometry args={[data.radius * 1.1, 32, 32]} />
          <meshBasicMaterial color="lightblue" transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>

        {/* Cincin Saturnus */}
        {isSaturn && (
          <SaturnRing radius={data.radius} />
        )}

        <pointLight intensity={2} distance={0} decay={1} />
      </mesh>
    </>
  );
}