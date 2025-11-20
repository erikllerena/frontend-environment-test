import React, { useEffect, useState } from "react";

const Install = () => {
    const [eventPrompt, setEventPrompt] = useState(null);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const handler = (e) => {
            e.preventDefault();
            setEventPrompt(e);
            setShowButton(true);
        };

        window.addEventListener("beforeinstallprompt", handler);

        return () => window.removeEventListener("beforeinstallprompt", handler);
    }, []);

    const handleInstallClick = () => {
        if (!eventPrompt) return;

        eventPrompt.prompt();

        eventPrompt.userChoice.then(() => {
            setEventPrompt(null);
            setShowButton(false);
        });
    };

    if (!showButton) return null;

    return (
        <div style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            padding: "12px 16px",
            background: "#0b2239",
            color: "white",
            borderRadius: "8px",
            boxShadow: "0 6px 10px rgba(0,0,0,0.5)",
            cursor: "pointer",
            zIndex: 9999
        }}
            onClick={handleInstallClick}
        >
            ○ Instalar como app
        </div>
    );
};

export default Install;
