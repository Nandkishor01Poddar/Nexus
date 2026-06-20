import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

export default function AICore() {
  const group = useRef();
  const core = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!group.current) return;

    // Floating
    group.current.position.y =
      Math.sin(clock.elapsedTime * 1.5) * 0.1;

    // Pulse
    const pulse =
      1 +
      Math.sin(clock.elapsedTime * 3) *
      0.05;

    core.current.scale.set(
      pulse,
      pulse,
      pulse
    );

    // Rotate Rings
    ring1.current.rotation.z += 0.01;
    ring2.current.rotation.x += 0.007;
  });

  return (
    <group
      ref={group}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
        setHovered(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
        setHovered(false);
      }}
    >
      {/* Core */}
      <mesh ref={core}>
        <sphereGeometry args={[0.62, 64, 64]} />

        <meshStandardMaterial
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={hovered ? 4.5 : 2.8}
        />
      </mesh>

      {/* Glow */}
      <mesh scale={1.45}>
        <sphereGeometry args={[0.62, 64, 64]} />

        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Ring */}
      <mesh
        ref={ring1}
        rotation={[1.2, 0, 0]}
      >
        <torusGeometry
          args={[0.95, 0.02, 24, 180]}
        />

        <meshBasicMaterial color="#93c5fd" />
      </mesh>

      {/* Ring */}
      <mesh
        ref={ring2}
        rotation={[0, 1.1, 0]}
      >
        <torusGeometry
          args={[1.12, 0.018, 24, 180]}
        />

        <meshBasicMaterial color="#bfdbfe" />
      </mesh>
    </group>
  );
}