import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Earth() {
  const earthRef = useRef();

  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={earthRef}>
      {/* Planet */}
      <mesh>
        <sphereGeometry args={[1.1, 64, 64]} />

        <meshStandardMaterial
          color="#2563eb"
          emissive="#1e40af"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Atmosphere */}
      <mesh scale={1.18}>
        <sphereGeometry args={[1.1, 64, 64]} />

        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Saturn Ring */}
      <mesh rotation={[1.3, 0, 0]}>
        <torusGeometry
          args={[1.7, 0.05, 16, 100]}
        />

        <meshBasicMaterial
          color="#cbd5e1"
        />
      </mesh>
    </group>
  );
}