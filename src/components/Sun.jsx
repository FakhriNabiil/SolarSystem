import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function Sun() {

    const texture = useTexture("/textures/sun.jpg");
    return (
        <mesh>
            <sphereGeometry args={[2, 32, 32]} />
            <meshBasicMaterial map={texture} />
            <mesh>
                <sphereGeometry args={[2.2, 32, 32]} />
                <meshBasicMaterial color={"#FF6000"} transparent opacity={0.3} side={THREE.DoubleSide}/>
                {/* <meshStandardMaterial color="#FDB813" emissive="#FDB813" emissiveIntensity={1.5}/> */}
            </mesh>
            <mesh>
                <sphereGeometry args={[2.3, 32, 32]} />
                <meshBasicMaterial color={"#FFA500"} transparent opacity={0.2} side={THREE.DoubleSide}/>
            </mesh>
            <pointLight intensity={15} distance={300} decay={1} />
        </mesh>
    );
}