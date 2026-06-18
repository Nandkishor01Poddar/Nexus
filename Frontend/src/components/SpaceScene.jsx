import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import Earth from "./Earth";
import { useRef } from "react";

function FloatingPlanet() {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        1.2 + Math.sin(clock.elapsedTime) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <Earth />
    </group>
  );
}

export default function SpaceScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={2} />

      <pointLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <Stars
        radius={120}
        depth={60}
        count={8000}
        factor={5}
        fade
      />

      <FloatingPlanet />
    </Canvas>
  );
}