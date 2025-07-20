import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LibroCard from "./LibroCard";
import LibroForm from "./LibroForm";
import LibroTabla from "./LibroTabla";



const Catalogo = () => {
  const [libros, setLibros] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [libroEnEdicion, setLibroEnEdicion] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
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
      {/* Encabezado y botón */}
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
        <button
          onClick={() => navigate("/carrito")}
          style={{
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🛒 Ir al carrito
        </button>
      </div>

      {/* 🔍 Buscador */}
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

      {/* 🖼️ Tarjetas */}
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
            <LibroCard key={libro.id} libro={libro} />
          ))
        )}
      </div>

      {/* 🧾 CRUD debajo del catálogo */}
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
