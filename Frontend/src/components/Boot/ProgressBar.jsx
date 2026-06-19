import { motion } from "framer-motion";

export default function ProgressBar({ progress }) {
  return (
    <div
      style={{
        width: "600px",
        maxWidth: "90%",
        marginTop: "40px",
      }}
    >
      <div
        style={{
          height: "10px",
          background: "#1e293b",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <motion.div
          animate={{
            width: `${progress}%`,
          }}
          transition={{
            duration: 0.2,
          }}
          style={{
            height: "100%",
            background: "#22d3ee",
          }}
        />
      </div>

      <p
        style={{
          marginTop: "12px",
          textAlign: "right",
          color: "#22d3ee",
        }}
      >
        {progress}%
      </p>
    </div>
  );
}