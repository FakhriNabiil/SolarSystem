import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function Planet({ data, onClick }) {
  const orbitRef = useRef();
  const angle = useRef(Math.random() * Math.PI * 2);
  const texture = useTexture(data.texture);
//   const atmosphereTexture = useTexture(data.atmosphere? data.atmosphereTexture : null);

  useFrame(() => {
    angle.current += data.speed * 0.05;
    orbitRef.current.position.x = Math.cos(angle.current) * data.distance;
    orbitRef.current.position.z = Math.sin(angle.current) * data.distance;
    orbitRef.current.rotation.y += 0.005;
  });

  return (
    <>
      {/* Orbit ring */}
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
            <meshBasicMaterial color="lightblue" transparent opacity={0.1} side={THREE.DoubleSide}/>
            {/* <meshStandardMaterial color="#FDB813" emissive="#FDB813" emissiveIntensity={1.5}/> */}
          </mesh>
        
        <pointLight intensity={2} distance={0} decay={1} />
      </mesh>
    </>
  );
}