import { useEffect, useState } from "react";

const logs = [
  "Initializing Neural Core...",
  "Loading AI Modules...",
  "Connecting Quantum Network...",
  "Verifying Identity...",
  "User Found : Nandkishor",
  "Launching NEXUS..."
];

export default function Terminal({ onComplete }) {
  const [visibleLogs, setVisibleLogs] = useState([]);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setVisibleLogs((prev) => [...prev, logs[index]]);

      index++;

      if (index === logs.length) {
        clearInterval(interval);

        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    }, 900);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: "650px",
        maxWidth: "90%",
        background: "#07111f",
        border: "1px solid #1e40af",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        color: "#22d3ee",
        fontFamily: "monospace",
        minHeight: "220px",
      }}
    >
      {visibleLogs.map((log, index) => (
        <div
          key={index}
          style={{
            marginBottom: "12px",
          }}
        >
          {"> "} {log}

          <span
            style={{
              color: "#22c55e",
              marginLeft: "10px",
            }}
          >
            ✔ DONE
          </span>
        </div>
      ))}
    </div>
  );
}