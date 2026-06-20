import "./../styles/Home.css";

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import SpaceScene from "../components/SpaceScene";
import GlowButton from "../components/UI/GlowButton";

export default function Home() {
  const navigate = useNavigate();

  const openGalaxy = () => {
    navigate("/galaxy");
  };

  return (
    <div className="home">

      <div className="scene">
        <SpaceScene />
      </div>

      <div className="overlay">

        <motion.h1
          className="title"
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
        >
          NEXUS
        </motion.h1>

        <GlowButton
          onClick={openGalaxy}
        >
          ENTER NEXUS
        </GlowButton>

        <motion.p
          className="subtitle"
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
          The Digital Twin of Nandkishor
        </motion.p>

      </div>

    </div>
  );
}