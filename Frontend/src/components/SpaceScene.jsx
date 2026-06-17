import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

function SpaceScene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 5],
      }}
    >
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        fade
      />
    </Canvas>
  );
}

export default SpaceScene;