import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

import GalaxyPlanet from "./GalaxyPlanet";
import planets from "./Planets";
import AICore from "./AICore";
import CameraRig from "./CameraRig";

export default function GalaxyScene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 8],
        fov: 55,
      }}
    >
      <color attach="background" args={["#020617"]} />

      <ambientLight intensity={1.2} />

      <pointLight
        position={[5, 5, 5]}
        intensity={22}
        color="#60a5fa"
      />

      <pointLight
        position={[-5, -3, 2]}
        intensity={10}
        color="#1d4ed8"
      />

      <Stars
        radius={150}
        depth={80}
        count={12000}
        factor={6}
        fade
      />

      <CameraRig />

      <AICore />

      {planets.map((planet) => (
        <GalaxyPlanet
          key={planet.id}
          {...planet}
        />
      ))}
    </Canvas>
  );
}