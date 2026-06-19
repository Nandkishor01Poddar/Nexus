import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import BootHeader from "../components/Boot/BootHeader";
import ProgressBar from "../components/Boot/ProgressBar";
import Terminal from "../components/Boot/Terminal";

export default function Boot() {

    const [terminalFinished, setTerminalFinished] = useState(false);

    const navigate = useNavigate();

    const [progress, setProgress] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {

            setProgress(prev => {

                if (prev >= 100) {

                    clearInterval(interval);

                    return 100;

                }

                return prev + 2;

            });

        }, 100);

        return () => clearInterval(interval);

    }, []);

    useEffect(() => {
        if (!terminalFinished || progress < 100) return;

        const timer = setTimeout(() => {
            navigate("/home");
        }, 1200);

        return () => clearTimeout(timer);
    }, [progress, terminalFinished, navigate]);

    return (
        <div
            style={{
                background: "#030712",
                color: "#22d3ee",
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                fontFamily: "monospace",
            }}
        >
            <BootHeader />

            <Terminal
                onComplete={() => setTerminalFinished(true)}
            />

            <ProgressBar progress={progress} />
        </div>
    );
}