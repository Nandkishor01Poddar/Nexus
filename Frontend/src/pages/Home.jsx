import { motion } from "framer-motion";
import SpaceScene from "../components/SpaceScene";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "#000",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
        }}
      >
        <SpaceScene />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          color: "white",
          zIndex: 10,
        }}
      >
        <motion.h1
          initial={{
            opacity: 0,
            y: -50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.5,
          }}
          style={{
            fontSize: "5rem",
            letterSpacing: "8px",
            marginBottom: "15px",

            textShadow:
              "0 0 20px #60a5fa, 0 0 40px #2563eb, 0 0 80px #2563eb",
          }}
        >
          NEXUS
        </motion.h1>

        <motion.button
          whileHover={{
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={() => navigate("/galaxy")}
          style={{
            marginBottom: "20px",
            padding: "16px 42px",
            border: "none",
            borderRadius: "40px",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            letterSpacing: "2px",

            boxShadow:
              "0 0 25px #2563eb, 0 0 50px rgba(37,99,235,.4)",
          }}
        >
          ENTER NEXUS
        </motion.button>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
            duration: 1,
          }}
          style={{
            color: "#d1d5db",
            fontSize: "1rem",
          }}
        >
          The Digital Twin Of Nandkishor
        </motion.p>
      </div>
    </div>
  );
}