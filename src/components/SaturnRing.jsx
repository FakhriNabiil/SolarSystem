import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Cincin Saturnus -- material KEMBALI ke meshBasicMaterial (unlit).
 * Alasan: geometry cincin datar tipis, normal vector nyaris tegak lurus
 * terhadap arah datang cahaya dari Matahari -> term (L·N) di Phong
 * mendekati 0 -> cincin jadi hitam. Cincin partikel es/debu bersifat
 * scattering (meneruskan & memantulkan cahaya sendiri), bukan permukaan
 * opaque yang menerima Phong shading -- unlit adalah pilihan fisik yang tepat.
 *
 * anisotropy dinaikkan ke maxAnisotropy GPU (biasanya 16x) agar tekstur
 * tidak blur saat dilihat dari sudut miring/oblique.
 */
export default function SaturnRing({ radius }) {
  const { gl } = useThree();
  const maxAniso = gl.capabilities.getMaxAnisotropy();

  const ringTexture = useTexture("/textures/saturn_ring_alpha.png");

  ringTexture.wrapS = THREE.ClampToEdgeWrapping;
  ringTexture.wrapT = THREE.RepeatWrapping;
  ringTexture.anisotropy = maxAniso; // cegah blur saat dilihat oblique
  ringTexture.needsUpdate = true;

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

  return (
    <mesh rotation={[Math.PI / 2.2, 0, 0]} geometry={ringGeo}>
      <meshBasicMaterial
        map={ringTexture}
        alphaMap={ringTexture}
        side={THREE.DoubleSide}
        depthWrite={false}
        transparent
      />
    </mesh>
  );
}
