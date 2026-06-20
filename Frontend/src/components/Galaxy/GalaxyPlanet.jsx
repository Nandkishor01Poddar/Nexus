import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";

export default function GalaxyPlanet({
  name,
  color,
  position,
  size,
  route,
  type,
}) {
  const group = useRef();
  const planet = useRef();
  const moon = useRef();
  const ring = useRef();

  const navigate = useNavigate();

  const [hovered, setHovered] = useState(false);

  const offset = useMemo(
    () => Math.random() * Math.PI * 2,
    []
  );

  const labelY =
    position[1] < 0
      ? size + 0.45
      : -(size + 0.45);

  useFrame(({ clock }) => {
    if (!group.current || !planet.current) return;

    // Keep original position
    group.current.position.set(
      position[0],
      position[1],
      position[2] || 0
    );

    // Floating animation
    planet.current.position.y =
      Math.sin(clock.elapsedTime * 1.3 + offset) *
      0.08;

    // Planet rotation
    planet.current.rotation.y += 0.0035;

    // Hover Scale
    const target = hovered ? 1.15 : 1;

    planet.current.scale.lerp(
      new THREE.Vector3(target, target, target),
      0.08
    );

    // Contact Moon
    if (moon.current) {
      moon.current.position.x =
        Math.cos(clock.elapsedTime) *
        (size + 0.32);

      moon.current.position.z =
        Math.sin(clock.elapsedTime) *
        (size + 0.32);
    }

    // Skills Ring
    if (ring.current) {
      ring.current.rotation.z += 0.012;
    }
  });

  return (
    <group ref={group}>
      <mesh
        ref={planet}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
          setHovered(true);
        }}
        onPointerOut={() => {
          document.body.style.cursor = "default";
          setHovered(false);
        }}
        onClick={() => navigate(route)}
      >
        <sphereGeometry args={[size, 64, 64]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 1.8 : 0.5}
        />
      </mesh>

      {/* About */}
      {type === "earth" && (
        <mesh scale={1.08}>
          <sphereGeometry args={[size, 64, 64]} />
          <meshBasicMaterial
            color="#7dd3fc"
            transparent
            opacity={0.12}
          />
        </mesh>
      )}

      {/* Skills */}
      {type === "energy" && (
        <mesh
          ref={ring}
          rotation={[1.2, 0, 0]}
        >
          <torusGeometry
            args={[size + 0.22, 0.03, 16, 120]}
          />

          <meshBasicMaterial color="#22c55e" />
        </mesh>
      )}

      {/* Projects */}
      {type === "crystal" && (
        <mesh scale={1.15}>
          <sphereGeometry args={[size, 32, 32]} />

          <meshBasicMaterial
            color="#d8b4fe"
            transparent
            opacity={0.08}
          />
        </mesh>
      )}

      {/* Contact */}
      {type === "moon" && (
        <mesh ref={moon}>
          <sphereGeometry args={[0.12, 32, 32]} />

          <meshStandardMaterial
            color="#fde047"
            emissive="#fde047"
            emissiveIntensity={1}
          />
        </mesh>
      )}

      <Text
        position={[0, labelY, 0]}
        fontSize={0.18}
        color="white"
        anchorX="center"
        anchorY="middle"
        visible={hovered}
      >
        {name}
      </Text>
    </group>
  );
}