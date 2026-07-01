import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import SaturnRing from "./SaturnRing.jsx";

/**
 * ============================================================================
 *  TRANSFORMASI GEOMETRI PLANET — Translasi (T), Rotasi (R), Scaling (S)
 * ============================================================================
 * Posisi & orientasi tiap planet didapat dari komposisi matriks homogen 4x4:
 *
 *      M = T(orbit) · R(spin) · S(radius)
 *
 * Sebuah titik p pada mesh planet ditransformasi sebagai: p' = M · p
 * Urutan ini (scale -> rotate -> translate, dibaca dari kanan ke kiri)
 * memastikan: planet di-scale dulu di origin lokal (S), lalu dirotasi
 * pada sumbunya sendiri / spin (R), baru kemudian dipindahkan ke posisi
 * orbitnya relatif terhadap Matahari (T).
 * Referensi: Foley, van Dam, Feiner, Hughes — Computer Graphics:
 * Principles and Practice, Ch. 5 (Geometrical Transformations).
 *
 * CATATAN KONVENSI: fungsi THREE.Matrix4.set(...) menerima 16 argumen
 * dalam urutan ROW-MAJOR (baris demi baris, sesuai notasi buku teks),
 * walau secara internal Three.js menyimpannya sebagai array column-major.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// Matriks Rotasi terhadap sumbu Y (dipakai untuk orbit & spin planet)
//
//   Ry(θ) = | cosθ    0   sinθ   0 |
//           |  0      1    0     0 |
//           | -sinθ   0   cosθ   0 |
//           |  0      0    0     1 |
// ----------------------------------------------------------------------------
function setRotationY(target, theta) {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  target.set(
    c, 0, s, 0,
    0, 1, 0, 0,
   -s, 0, c, 0,
    0, 0, 0, 1
  );
  return target;
}

// ----------------------------------------------------------------------------
// Matriks Translasi homogen
//
//   T(tx,ty,tz) = | 1  0  0  tx |
//                 | 0  1  0  ty |
//                 | 0  0  1  tz |
//                 | 0  0  0  1  |
// ----------------------------------------------------------------------------
function setTranslation(target, tx, ty, tz) {
  target.set(
    1, 0, 0, tx,
    0, 1, 0, ty,
    0, 0, 1, tz,
    0, 0, 0, 1
  );
  return target;
}

// ----------------------------------------------------------------------------
// Matriks Scaling homogen
//
//   S(sx,sy,sz) = | sx  0   0   0 |
//                 |  0  sy  0   0 |
//                 |  0  0   sz  0 |
//                 |  0  0   0   1 |
// ----------------------------------------------------------------------------
function setScale(target, sx, sy, sz) {
  target.set(
    sx, 0, 0, 0,
    0, sy, 0, 0,
    0, 0, sz, 0,
    0, 0, 0, 1
  );
  return target;
}

export default function Planet({ data, onClick, orbitSpeedMultiplier = 1, rotationSpeedMultiplier = 1, scaleMultiplier = { x: 1, y: 1, z: 1 }}) {
  const orbitRef = useRef();   // mesh planet -> menerima matriks gabungan M

  // Sudut-sudut dinamis (state animasi)
  const orbitAngle = useRef(Math.random() * Math.PI * 2); // θ -- posisi sudut mengelilingi Matahari
  const spinAngle = useRef(0);                            // φ -- rotasi planet pada sumbunya sendiri

  // Buffer matriks & vektor dialokasikan SEKALI saja (bukan tiap frame),
  // lalu diisi ulang (mutate in-place) setiap useFrame -> hemat memori,
  // mencegah lag akibat garbage collection saat slider digerakkan.
  const T = useRef(new THREE.Matrix4());
  const R = useRef(new THREE.Matrix4());
  const S = useRef(new THREE.Matrix4());
  const M = useRef(new THREE.Matrix4());
  const radialVec = useRef(new THREE.Vector3());

  const texture = useTexture(data.texture);
  const isSaturn = data.name?.toLowerCase().includes("saturn");

  // Matikan auto-update matrix bawaan Three.js sekali di awal,
  // karena kita akan menyuplai matrix secara manual setiap frame.
  useEffect(() => {
    if (orbitRef.current) {
      orbitRef.current.matrixAutoUpdate = false;
    }
  }, []);

  useFrame(() => {
    // dθ/dt -- kecepatan sudut mengelilingi Matahari (orbit)
    orbitAngle.current += data.speed * orbitSpeedMultiplier;
    // dφ/dt -- kecepatan sudut rotasi pada sumbu planet (spin)
    spinAngle.current += 0.005 * rotationSpeedMultiplier;

    // 1) Hitung posisi orbit dengan MENERAPKAN matriks rotasi Ry(θ)
    //    pada vektor radial (distance, 0, 0) -- bukan cos/sin manual:
    //    posisi_orbit = Ry(θ) · (distance, 0, 0, 1)^T
    setRotationY(R.current, orbitAngle.current);
    radialVec.current.set(data.distance, 0, 0).applyMatrix4(R.current);

    // 2) Matriks Translasi T memindahkan origin lokal planet
    //    ke posisi orbit yang baru dihitung di atas.
    setTranslation(T.current, radialVec.current.x, radialVec.current.y, radialVec.current.z);

    // 3) Matriks Rotasi R (dipakai ulang) -- kali ini untuk SPIN planet
    //    pada sumbu Y miliknya sendiri (independen dari sudut orbit).
    setRotationY(R.current, spinAngle.current);

    // 4) Matriks Scaling S membesarkan unit sphere (radius geometri = 1)
    //    menjadi ukuran radius planet yang sesungguhnya.
    //    Diperbarui dengan scaleMultiplier dari user.
    setScale(S.current, data.radius * scaleMultiplier.x, data.radius * scaleMultiplier.y, data.radius * scaleMultiplier.z);

    // 5) Komposisi akhir: M = T · R · S  (scale -> rotate -> translate)
    M.current.multiplyMatrices(T.current, R.current).multiply(S.current);

    const mesh = orbitRef.current;
    if (mesh) {
      // Terapkan matriks gabungan langsung ke local matrix mesh.
      mesh.matrix.copy(M.current);
      mesh.matrixWorldNeedsUpdate = true;

      // Sinkronkan kembali position/quaternion/scale dari matriks M agar
      // kode lain (mis. CameraController, panel info real-time) yang
      // membaca mesh.position tetap mendapat nilai yang benar -- TANPA
      // membuat Three.js menimpa matrix kita (matrixAutoUpdate = false).
      M.current.decompose(mesh.position, mesh.quaternion, mesh.scale);
    }
  });

  return (
    <>
      {/* Orbit ring (jalur orbit) -- statis, representasi visual lintasan saja */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[data.distance - 0.03, data.distance + 0.03, 128]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>

      {/* Planet -- geometry unit sphere (radius=1); ukuran sebenarnya
          ditentukan oleh matriks Scaling S di useFrame, bukan argumen geometry */}
      <mesh ref={orbitRef} onClick={(e) => { e.stopPropagation(); onClick(data, orbitRef); }}>
        <sphereGeometry args={[1, 32, 32]} />

        {/*
          Phong shading: I = ka·Ia + kd·(L·N)·Id + ks·(R·V)^n·Is
          - map        -> menentukan warna dasar tekstur (mempengaruhi kd secara visual)
          - shininess  -> eksponen n pada term specular (R·V)^n
          - specular   -> warna ks·Is; dibuat gelap karena permukaan planet
                          (batuan/gas) bersifat matte, bukan mengkilap seperti logam/plastik
        */}
        <meshPhongMaterial
          map={texture}
          shininess={20}
          specular={"#111111"}
        />

        {/* Lapisan atmosfer tipis -- unlit (glow shell), dalam unit lokal (ikut ter-scale oleh S) */}
        <mesh>
          <sphereGeometry args={[1.1, 32, 32]} />
          <meshBasicMaterial color="lightblue" transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>

        {/* Cincin Saturnus -- radius=1 (unit lokal), ikut ter-scale oleh S milik parent */}
        {isSaturn && <SaturnRing radius={1} />}
      </mesh>
    </>
  );
}
