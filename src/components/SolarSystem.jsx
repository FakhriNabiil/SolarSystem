import { useState, useRef, useEffect } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import Sun from "./Sun";
import Planet from "./Planet";
import LiveInfoUpdater from "./LiveInfoUpdater";
import { planetsData } from "../data/planets";
import PropertyInfo from "./PropertyInfo";
import LandingPage from "./LandingPage";
import AudioCaption from "./AudioCaption";
import IntroCamera from "./IntroCamera";
import { stopSpeaking } from "../utils/speak";

function CameraController({ target, controlsRef }) {
  const { camera }   = useThree();
  const arriving     = useRef(true);
  const frameCount   = useRef(0);
  const prevPos      = useRef(new THREE.Vector3());
  const delta        = useRef(new THREE.Vector3());
  const desiredPos   = useRef(new THREE.Vector3());

  useEffect(() => {
    arriving.current   = true;
    frameCount.current = 0;
    if (target?.current) prevPos.current.copy(target.current.position);
  }, [target]);

  useFrame(() => {
    if (!target?.current || !controlsRef?.current) return;

    const planetPos = target.current.position;
    const controls  = controlsRef.current;

    if (arriving.current) {

      frameCount.current++;
      desiredPos.current.set(planetPos.x + 4, planetPos.y + 1, planetPos.z + 1);
      camera.position.lerp(desiredPos.current, 0.08);
      controls.target.lerp(planetPos, 0.1);
      controls.update();

      if (frameCount.current >= 80) {
        arriving.current = false;
        prevPos.current.copy(planetPos);
      }
    } else {

      delta.current.subVectors(planetPos, prevPos.current);
      camera.position.add(delta.current);
      controls.target.add(delta.current);
      prevPos.current.copy(planetPos);

    }
  });

  return null;
}

export default function SolarSystem() {
  const [selected, setSelected] = useState(null);
  const [camTarget, setCamTarget] = useState(null);
  const controlsRef = useRef();

  const [entered, setEntered] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);
  const [narration, setNarration] = useState(null);

  // State untuk mengontrol apakah panel properti terbuka atau tertutup
  const [panelOpen, setPanelOpen] = useState(true);

  // State untuk menyimpan skala masing-masing planet
  const [planetScales, setPlanetScales] = useState({});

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
    setNarration({
      text: data.info,
      key: `${data.name}-${Date.now()}`,
    });
  };

  const handleStart = () => {
    setEntered(true);
    setIntroPlaying(true);
  };

  const handleClose = () => {
    setSelected(null);
    setCamTarget(null);
    setNarration(null);  
    stopSpeaking();        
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
            scaleMultiplier={planetScales[planet.name] || { x: 1, y: 1, z: 1 }}
          />
        ))}

        {/* OrbitControls selalu aktif -- kontrol tidak dimatikan saat planet dipilih */}
        <OrbitControls ref={controlsRef} enablePan={false} enabled={!introPlaying} />

        <IntroCamera playing={introPlaying} onDone={() => setIntroPlaying(false)} />

        <CameraController target={camTarget} controlsRef={controlsRef} />

        {selected && (
          <LiveInfoUpdater
            target={camTarget}
            posRefs={{ x: posXRef, y: posYRef, z: posZRef }}
            rotRef={rotYRef}
          />
        )}
      </Canvas>
      {entered && (
        <PropertyInfo
          panelOpen={panelOpen}
          setPanelOpen={setPanelOpen}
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
          planetScales={planetScales}
          setPlanetScales={setPlanetScales}
        />
      )}

      {narration && (
        <AudioCaption
          key={narration.key}
          icon="🎙️"
          text={narration.text}
          speak={true}      
          position="side"    
          onDone={() => setNarration(null)}
        />
      )}

      {!entered && <LandingPage onStart={handleStart} />}
    </div>
  );
}
