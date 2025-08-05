import React, { useState } from "react";

const Login = () => {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ correo, clave }),
      });

      // Si la respuesta NO es exitosa (por ejemplo 401), lanza error
      if (!response.ok) {
        throw new Error("Credenciales incorrectas");
      }

      // Verificamos que la respuesta tenga contenido antes de convertirla a JSON
      const text = await response.text();
      const data = text ? JSON.parse(text) : null;

    if (data && data.id) {
    localStorage.setItem("usuario", JSON.stringify(data)); // Guardar sesión
    setMensaje(`Bienvenido, ${data.nombre}`);
    window.location.href = "/Home"; // Redirige al catálogo, si usas esa ruta
    } else {
    setMensaje("Correo o clave incorrectos.");
    }
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      setMensaje("❌ Correo o contraseña incorrectos.");
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "400px", margin: "auto" }}>
      <h2>Inicio de Sesión</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
          style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          required
          style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "0.7rem",
            backgroundColor: "#2b7cd6",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Ingresar
        </button>
      </form>
      {mensaje && <p style={{ marginTop: "1rem", color: "crimson" }}>{mensaje}</p>}
    </div>
  );
};

export default Login;
