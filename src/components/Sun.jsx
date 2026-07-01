import { useTexture } from "@react-three/drei";
import * as THREE from "three";

/**
 * ============================================================================
 *  SUMBER CAHAYA UTAMA (Phong Lighting Model)
 * ============================================================================
 * Matahari berperan sebagai SATU-SATUNYA sumber cahaya utama dalam scene,
 * sesuai model Phong:
 *
 *      I = ka·Ia + kd·(L·N)·Id + ks·(R·V)^n·Is
 *
 * - prop `intensity`      -> menentukan Id & Is (intensitas diffuse + specular
 *                            yang dipancarkan pointLight ini)
 * - prop `lightPosition`  -> menentukan vektor arah cahaya L pada setiap titik
 *                            permukaan planet:
 *                            L = normalize(lightPosition - titik_permukaan)
 *
 * Posisi pointLight SENGAJA dipisah dari posisi mesh bola Matahari (mesh
 * tetap diam di origin), agar pengguna dapat menggeser sumber cahaya secara
 * independen lewat slider dan langsung melihat efeknya pada term (L·N) di
 * permukaan planet -- tanpa perlu memindahkan Matahari secara visual.
 *
 * CATATAN: material bola Matahari sendiri TETAP memakai meshBasicMaterial
 * (bukan meshPhongMaterial). Ini disengaja: Matahari adalah EMITTER (sumber
 * Is), bukan permukaan yang menerima pencahayaan dari luar, sehingga model
 * Phong (yang menghitung cahaya MASUK ke suatu permukaan) tidak relevan
 * diterapkan pada objek yang justru menjadi sumber cahaya itu sendiri.
 * ============================================================================
 */
export default function Sun({ intensity = 15, lightPosition = [0, 0, 0] }) {
    const texture = useTexture("/textures/sun.jpg");

    return (
        <>
            <mesh>
                <sphereGeometry args={[2, 32, 32]} />
                <meshBasicMaterial map={texture} />

                {/* Lapisan corona/glow -- unlit, hanya efek visual tambahan */}
                <mesh>
                    <sphereGeometry args={[2.2, 32, 32]} />
                    <meshBasicMaterial color={"#FF6000"} transparent opacity={0.3} side={THREE.DoubleSide} />
                </mesh>
                <mesh>
                    <sphereGeometry args={[2.3, 32, 32]} />
                    <meshBasicMaterial color={"#FFA500"} transparent opacity={0.2} side={THREE.DoubleSide} />
                </mesh>
            </mesh>

            {/* Sumber cahaya utama Phong -- posisi & intensitas dikontrol dari panel UI */}
            <pointLight position={lightPosition} intensity={intensity} distance={300} decay={1} />
        </>
    );
}
