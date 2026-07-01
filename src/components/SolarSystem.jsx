import { useState, useRef, useEffect } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import Sun from "./Sun";
import Planet from "./Planet";
import LiveInfoUpdater from "./LiveInfoUpdater";
import { planetsData } from "../data/planets";
import PropertyInfo from "./PropertyInfo";

/**
 * CameraController — dua fase:
 *
 * FASE 1 (fly-to, 80 frame pertama):
 *   Kamera lerp ke offset dekat planet. Pakai FRAME COUNTER bukan
 *   distance threshold -- planet terus bergerak, jadi desiredPos ikut
 *   bergerak, distance threshold tidak pernah tercapai (bug versi lama).
 *
 * FASE 2 (follow, setelah 80 frame):
 *   delta = planetPos(t) − planetPos(t−1)
 *   camera.position += delta  |  controls.target += delta
 *   Sudut & jarak yang user set via drag tetap terjaga.
 *   controls.update() TIDAK dipanggil di sini -- OrbitControls sudah
 *   panggil sendiri di priority 0 sebelum useFrame ini (priority 1).
 *   Kita cukup shift camera + target di atas hasil update OrbitControls.
 */
function CameraController({ target, controlsRef }) {
  const { camera }   = useThree();
  const arriving     = useRef(true);
  const frameCount   = useRef(0);
  const prevPos      = useRef(new THREE.Vector3());
  const delta        = useRef(new THREE.Vector3());
  const desiredPos   = useRef(new THREE.Vector3()); // reuse, hindari alokasi tiap frame

  useEffect(() => {
    arriving.current   = true;
    frameCount.current = 0;
    if (target?.current) prevPos.current.copy(target.current.position);
  }, [target]);

  // priority 1 = jalan SETELAH OrbitControls (priority 0)
  // drag user sudah diproses OrbitControls sebelum kita masuk sini
  useFrame(() => {
    if (!target?.current || !controlsRef?.current) return;

    const planetPos = target.current.position;
    const controls  = controlsRef.current;

    if (arriving.current) {
      // --- FASE 1: fly-to ---
      frameCount.current++;
      desiredPos.current.set(planetPos.x + 4, planetPos.y + 1, planetPos.z + 1);
      camera.position.lerp(desiredPos.current, 0.08);
      controls.target.lerp(planetPos, 0.1);
      controls.update(); // perlu di sini karena kita ubah target secara manual

      if (frameCount.current >= 80) {
        arriving.current = false;
        prevPos.current.copy(planetPos);
      }
    } else {
      // --- FASE 2: follow via delta shift ---
      // OrbitControls sudah update camera dari drag user (priority 0)
      // kita tinggal geser hasil itu sejauh planet bergerak frame ini
      delta.current.subVectors(planetPos, prevPos.current);
      camera.position.add(delta.current);
      controls.target.add(delta.current);
      prevPos.current.copy(planetPos);
      // tidak panggil controls.update() -- akan dipanggil drei di frame berikutnya
    }
  });

  return null;
}

export default function SolarSystem() {
  const [selected, setSelected] = useState(null);
  const [camTarget, setCamTarget] = useState(null);
  const controlsRef = useRef();

  // === Property panel state: transformasi & tampilan ===
  const [orbitSpeed, setOrbitSpeed] = useState(1);
  const [rotationSpeed, setRotationSpeed] = useState(1);
  const [showStars, setShowStars] = useState(true);

  // === Property panel state: Pencahayaan (Phong Shading) ===
  const [ambientIntensity, setAmbientIntensity] = useState(0.1);
  const [sunIntensity, setSunIntensity] = useState(15);
  const [lightX, setLightX] = useState(0);
  const [lightY, setLightY] = useState(0);
  const [lightZ, setLightZ] = useState(0);

  // === Info teknis real-time ===
  const posXRef = useRef(null);
  const posYRef = useRef(null);
  const posZRef = useRef(null);
  const rotYRef = useRef(null);
  const [polyCount, setPolyCount] = useState(0);

  useEffect(() => {
    const mesh = camTarget && camTarget.current;
    if (mesh && mesh.geometry) {
      const geo = mesh.geometry;
      const triangleCount = geo.index
        ? geo.index.count / 3
        : geo.attributes.position.count / 3;
      setPolyCount(triangleCount);
    } else {
      setPolyCount(0);
    }
  }, [camTarget, selected]);

  const handlePlanetClick = (data, ref) => {
    setSelected(data);
    setCamTarget(ref);
  };

  const handleClose = () => {
    setSelected(null);
    setCamTarget(null);
    // Reset pivot OrbitControls ke origin saat panel ditutup
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black">
      <Canvas
        className="w-full h-full"
        camera={{ position: [0, 20, 40], fov: 60 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#000010"]} />
        <ambientLight intensity={ambientIntensity} />
        {showStars && <Stars radius={200} depth={60} count={5000} factor={4} />}

        <Sun intensity={sunIntensity} lightPosition={[lightX, lightY, lightZ]} />

        {planetsData.map((planet) => (
          <Planet
            key={planet.name}
            data={planet}
            onClick={handlePlanetClick}
            orbitSpeedMultiplier={orbitSpeed}
            rotationSpeedMultiplier={rotationSpeed}
          />
        ))}

        {/* OrbitControls selalu aktif -- kontrol tidak dimatikan saat planet dipilih */}
        <OrbitControls ref={controlsRef} enablePan={false} />

        <CameraController target={camTarget} controlsRef={controlsRef} />

        {selected && (
          <LiveInfoUpdater
            target={camTarget}
            posRefs={{ x: posXRef, y: posYRef, z: posZRef }}
            rotRef={rotYRef}
          />
        )}
      </Canvas>

      <PropertyInfo
        orbitSpeed={orbitSpeed}
        setOrbitSpeed={setOrbitSpeed}
        rotationSpeed={rotationSpeed}
        setRotationSpeed={setRotationSpeed}
        showStars={showStars}
        setShowStars={setShowStars}
        ambientIntensity={ambientIntensity}
        setAmbientIntensity={setAmbientIntensity}
        sunIntensity={sunIntensity}
        setSunIntensity={setSunIntensity}
        lightX={lightX}
        setLightX={setLightX}
        lightY={lightY}
        setLightY={setLightY}
        lightZ={lightZ}
        setLightZ={setLightZ}
        selected={selected}
        setSelected={setSelected}
        setCamTarget={setCamTarget}
        onClose={handleClose}
        posXRef={posXRef}
        posYRef={posYRef}
        posZRef={posZRef}
        rotYRef={rotYRef}
        polyCount={polyCount}
      />
    </div>
  );
}
