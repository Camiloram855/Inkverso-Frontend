import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("usuario");
    if (user) {
      setUsuario(JSON.parse(user));
    }
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    setUsuario(null);
    navigate("/login");
  };

  return (
    <header
      style={{
        background: "linear-gradient(90deg, #1e3a8a 0%, #2563eb 100%)",
        color: "#ffffff",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "4px solid #93c5fd",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)",
      }}
    >
      {/* Logo + nombre */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
          alt="Logo"
          style={{ width: "36px", height: "36px" }}
        />
        <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", margin: 0 }}>
          Librería <span style={{ color: "#facc15" }}>ARES</span>
        </h1>
      </div>

      {/* Botones de navegación */}
      <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link
          to="/carrito"
          style={{
            padding: "8px 16px",
            backgroundColor: "#facc15",
            color: "#1e3a8a",
            borderRadius: "8px",
            fontWeight: "bold",
            textDecoration: "none",
            transition: "background 0.3s",
          }}
        >
          🛒 Carrito
        </Link>

        {usuario ? (
          <>
            <span style={{ color: "#facc15", fontWeight: "bold" }}>
              {usuario.nombre}
            </span>
            <button
              onClick={cerrarSesion}
              style={{
                padding: "8px 16px",
                backgroundColor: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              🚪 Cerrar sesión
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{
              padding: "8px 16px",
              backgroundColor: "#facc15",
              color: "#1e3a8a",
              borderRadius: "8px",
              fontWeight: "bold",
              textDecoration: "none",
              transition: "background 0.3s",
            }}
          >
            🔐 Iniciar sesión
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;

