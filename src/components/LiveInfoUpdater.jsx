import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * ============================================================================
 *  PEMBARU INFO TEKNIS REAL-TIME (Posisi XYZ & Sudut Rotasi)
 * ============================================================================
 * Komponen ini TIDAK merender objek visual apa pun (return null). Tugasnya
 * hanya membaca transformasi mesh planet yang sedang dipilih setiap frame,
 * lalu menuliskannya LANGSUNG ke DOM lewat refs (textContent) -- BUKAN lewat
 * useState/setState React.
 *
 * Alasan teknis: jika posisi/rotasi disimpan sebagai React state dan
 * di-update tiap frame (60x/detik), seluruh panel UI ikut re-render
 * 60x/detik -> menyebabkan lag pada slider & interaksi lain. Dengan menulis
 * langsung ke DOM via ref, siklus reconciliation React dilewati sama sekali
 * untuk data berfrekuensi tinggi ini.
 *
 * Update juga di-throttle (default tiap 100ms) -- cukup terasa real-time
 * bagi mata manusia, tapi jauh lebih ringan daripada menulis ke DOM 60x/detik.
 * ============================================================================
 */
export default function LiveInfoUpdater({ target, posRefs, rotRef, intervalMs = 100 }) {
  const lastUpdate = useRef(0);
  const eulerScratch = useRef(new THREE.Euler()); // buffer reuse, hindari alokasi tiap frame

  useFrame((state) => {
    if (!target || !target.current) return;

    const now = state.clock.elapsedTime * 1000;
    if (now - lastUpdate.current < intervalMs) return; // throttle
    lastUpdate.current = now;

    const mesh = target.current;
    const p = mesh.position; // posisi lokal == posisi dunia (planet langsung child dari scene)

    if (posRefs?.x?.current) posRefs.x.current.textContent = p.x.toFixed(2);
    if (posRefs?.y?.current) posRefs.y.current.textContent = p.y.toFixed(2);
    if (posRefs?.z?.current) posRefs.z.current.textContent = p.z.toFixed(2);

    // Sudut rotasi (spin) diekstrak dari quaternion mesh -> Euler sumbu Y,
    // lalu dikonversi ke derajat agar mudah dibaca pengguna.
    eulerScratch.current.setFromQuaternion(mesh.quaternion, "XYZ");
    const degY = THREE.MathUtils.radToDeg(eulerScratch.current.y) % 360;
    if (rotRef?.current) rotRef.current.textContent = `${degY.toFixed(1)}°`;
  });

  return null;
}
