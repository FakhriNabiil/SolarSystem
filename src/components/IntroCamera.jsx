import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Posisi kamera saat animasi dimulai jauh & tinggi, kesan "menukik dari luar angkasa"
const START_POS = new THREE.Vector3(0, 140, 320);
// Posisi kamera akhir -- sama seperti default camera Canvas [0, 20, 40]
const END_POS = new THREE.Vector3(0, 20, 40);

export default function IntroCamera({ playing, onDone, duration = 2800 }) {
  const { camera } = useThree();
  const startTime = useRef(null);

  useEffect(() => {
    if (playing) {
      startTime.current = null;
      camera.position.copy(START_POS);
      camera.lookAt(0, 0, 0);
    }
  }, [playing]);

  useFrame((state) => {
    if (!playing) return;

    const now = state.clock.elapsedTime * 1000;
    if (startTime.current === null) startTime.current = now;

    const elapsed = now - startTime.current;
    const t = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);

    camera.position.lerpVectors(START_POS, END_POS, eased);
    camera.lookAt(0, 0, 0);

    if (t >= 1) onDone?.();
  });

  return null;
}