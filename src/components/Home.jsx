import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LibroCard from "./LibroCard";
import LibroForm from "./LibroForm";
import LibroTabla from "./LibroTabla";
import DetalleLibro from "./DetalleLibro";
import Header from "./Header";

const Catalogo = () => {
  const [libros, setLibros] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [libroEnEdicion, setLibroEnEdicion] = useState(null);
  const [libroSeleccionado, setLibroSeleccionado] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Verificar si el usuario ha iniciado sesión
    const usuario = localStorage.getItem("usuario");
    if (!usuario) {
      navigate("/login");
      return; // Detener ejecución del efecto
    }

    obtenerLibros();
  }, []);

  const obtenerLibros = () => {
    fetch("http://localhost:8080/libros")
      .then((res) => res.json())
      .then((data) => setLibros(data))
      .catch((err) => console.error("❌ Error al obtener libros:", err));
  };

  const librosFiltrados = libros.filter((libro) =>
    `${libro.titulo} ${libro.autor}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="catalogo" style={{ padding: "20px" }}>
      <Header />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>📚 Catálogo de Libros</h2>
      </div>

      <div style={{ marginBottom: "30px", textAlign: "center" }}>
        <input
          type="text"
          placeholder="Buscar por título o autor..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "400px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
        />
      </div>

      <div
        className="catalogo-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {librosFiltrados.length === 0 ? (
          <p>No se encontraron libros.</p>
        ) : (
          librosFiltrados.map((libro) => (
            <LibroCard
              key={libro.id}
              libro={libro}
              onSeleccionar={() => setLibroSeleccionado(libro)}
            />
          ))
        )}
      </div>

      {libroSeleccionado && (
        <div style={{ marginTop: "40px" }}>
          <DetalleLibro libro={libroSeleccionado} />
          <button
            onClick={() => setLibroSeleccionado(null)}
            style={{
              marginTop: "10px",
              backgroundColor: "#dc2626",
              color: "#fff",
              border: "none",
              padding: "10px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            🔙 Cerrar detalle
          </button>
        </div>
      )}

      <div style={{ marginTop: "60px" }}>
        <h2 style={{ fontSize: "22px", marginBottom: "20px" }}>🛠️ Gestión de Libros</h2>
        <LibroForm
          libroEnEdicion={libroEnEdicion}
          onLibroGuardado={obtenerLibros}
        />
        <LibroTabla
          libros={libros}
          onEliminar={obtenerLibros}
          onEditar={setLibroEnEdicion}
        />
      </div>
    </div>
  );
};

export default Catalogo;
