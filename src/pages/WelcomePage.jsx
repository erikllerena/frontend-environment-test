// src/pages/WelcomePage.jsx
import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import httpClient from "../api/httpClient";
import "./WelcomePage.css";

const WelcomePage = () => {
  const history = useHistory();
  const [mensaje, setMensaje] = useState("");
  const [version, setVersion] = useState("");

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const [bienvenidaRes, versionRes] = await Promise.all([
          httpClient.get("/info/bienvenida"),
          httpClient.get("/info/version"),
        ]);
        setMensaje(bienvenidaRes.data);
        setVersion(versionRes.data);
      } catch (error) {
        console.error("Error obteniendo info", error);
      }
    };
    fetchInfo();
  }, []);

  const handleContinuar = () => {
    history.push("/proveedores");
  };

  return (
    <div className="welcome-wrapper">
      <div className="welcome-card">
        <div className="welcome-logo-container">
          <img src="/assets/images/avatar.jpg" alt="Logo Candidato" className="welcome-candidato" />
        </div>

        <h2 className="welcome-text">
          {mensaje || "Bienvenido Candidato 01"}
        </h2>

        <button className="btn btn-lg btn-dark" onClick={handleContinuar}>
          Continuar
        </button>

        <div className="welcome-version-bar">
          <span>versión {version || "0.0.1"}</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
