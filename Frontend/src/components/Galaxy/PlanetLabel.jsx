import { Html } from "@react-three/drei";

export default function PlanetLabel({ text }) {
  return (
    <Html center>
      <div
        style={{
          color: "white",
          fontSize: "14px",
          fontWeight: "bold",
          background: "rgba(0,0,0,.5)",
          padding: "6px 12px",
          borderRadius: "20px",
          border: "1px solid #3b82f6",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        {text}
      </div>
    </Html>
  );
}