import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import PlanetLabel from "./PlanetLabel";

export default function Planet({
  color,
  position,
  size,
  label,
  onClick,
}) {
  const ref = useRef();

  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    ref.current.rotation.y += 0.01;

    ref.current.position.y =
      position[1] +
      Math.sin(clock.elapsedTime + position[0]) * 0.12;

    const target = hovered ? 1.15 : 1;

    ref.current.scale.lerp(
      {
        x: target,
        y: target,
        z: target,
      },
      0.08
    );
  });

  return (
    <group position={position}>
      <mesh
        ref={ref}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
      >
        <sphereGeometry args={[size, 64, 64]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 1 : 0.5}
        />
      </mesh>

      {hovered && <PlanetLabel text={label} />}
    </group>
  );
}