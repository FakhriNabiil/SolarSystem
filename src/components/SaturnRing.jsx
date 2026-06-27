import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function SaturnRing({ radius }) {
  // 1. Load texture
  const ringTexture = useTexture("/textures/saturn_ring_alpha.png");

  // 2. Set wrapping mode (taruh di sini, tepat setelah load texture)
  ringTexture.wrapS = THREE.ClampToEdgeWrapping;
  ringTexture.wrapT = THREE.RepeatWrapping;
  ringTexture.needsUpdate = true;

  // 3. Buat geometry dengan UV remap
  const ringGeo = useMemo(() => {
    const innerR = radius * 1.4;
    const outerR = radius * 2.2;
    const geo = new THREE.RingGeometry(innerR, outerR, 64);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const v3 = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v3.fromBufferAttribute(pos, i);
      const distance = v3.length();
      const u = (distance - innerR) / (outerR - innerR);
      const angleUV = Math.atan2(v3.y, v3.x);
      uv.setXY(i, u, (angleUV + Math.PI) / (Math.PI * 2));
    }

    return geo;
  }, [radius]);

  // 4. Render mesh
  return (
    <mesh rotation={[Math.PI / 2.2, 0, 0]} geometry={ringGeo}>
      <meshBasicMaterial
        map={ringTexture}
        alphaMap={ringTexture}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
      <pointLight intensity={0.8} distance={0} decay={1} />
    </mesh>
  );
}