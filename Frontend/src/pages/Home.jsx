import { motion } from "framer-motion";
import SpaceScene from "../components/SpaceScene";

export default function Home() {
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
          inset: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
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
            letterSpacing: "5px",
          }}
        >
          NEXUS
        </motion.h1>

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
        >
          The Digital Twin Of Nandkishor
        </motion.p>
      </div>
    </div>
  );
}