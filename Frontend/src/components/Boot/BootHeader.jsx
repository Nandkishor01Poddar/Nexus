import { motion } from "framer-motion";

export default function BootHeader() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
      }}
      style={{
        textAlign: "center",
        marginBottom: "50px",
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          color: "white",
          letterSpacing: "8px",
          textShadow:
            "0 0 15px #3b82f6, 0 0 40px #2563eb",
        }}
      >
        NEXUS OS
      </h1>

      <p
        style={{
          marginTop: "10px",
          color: "#94a3b8",
          letterSpacing: "3px",
        }}
      >
        Neural Operating System v2.0
      </p>
    </motion.div>
  );
}