import { useNavigate } from "react-router-dom";

export default function Galaxy() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "black",
        color: "white",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          paddingTop: "40px",
        }}
      >
        GALAXY NAVIGATION
      </h1>

      <button
        onClick={() => navigate("/about")}
        style={{
          position: "absolute",
          top: "30%",
          left: "20%",
        }}
      >
        🪐 About Planet
      </button>

      <button
        onClick={() => navigate("/skills")}
        style={{
          position: "absolute",
          top: "60%",
          left: "70%",
        }}
      >
        🌍 Skills Planet
      </button>

      <button
        onClick={() => navigate("/projects")}
        style={{
          position: "absolute",
          top: "40%",
          left: "60%",
        }}
      >
        ☄ Projects Planet
      </button>

      <button
        onClick={() => navigate("/contact")}
        style={{
          position: "absolute",
          top: "70%",
          left: "30%",
        }}
      >
        🌙 Contact Planet
      </button>
    </div>
  );
}