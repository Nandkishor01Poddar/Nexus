import { motion } from "framer-motion";
import { COLORS, SHADOWS, FONTS } from "../../styles/themes.js";

export default function GlowButton({
  children,
  onClick,
  width = "260px",
}) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        boxShadow: SHADOWS.strongGlow,
      }}
      whileTap={{
        scale: 0.97,
      }}
      onClick={onClick}
      style={{
        width,
        padding: "16px 28px",
        borderRadius: "50px",
        border: `1px solid ${COLORS.secondary}`,
        background: COLORS.primary,
        color: COLORS.text,
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "600",
        fontFamily: FONTS.body,
        letterSpacing: "2px",
        boxShadow: SHADOWS.glow,
        transition: "0.3s",
      }}
    >
      {children}
    </motion.button>
  );
}