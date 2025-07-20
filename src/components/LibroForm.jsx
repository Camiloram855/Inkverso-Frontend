import React, { useState } from "react";

const LibroForm = ({ onLibroGuardado }) => {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevoLibro = { titulo, autor, descripcion, imagen };

    try {
      const res = await fetch("http://localhost:8080/libros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoLibro),
      });

      if (!res.ok) throw new Error("Error al guardar libro");

      setTitulo("");
      setAutor("");
      setDescripcion("");
      setImagen("");
      onLibroGuardado();
    } catch (error) {
      console.error("❌ Error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3 style={styles.heading}>➕ Agregar Libro</h3>

      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        style={styles.input}
        required
      />
      <input
        type="text"
        placeholder="Autor"
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
        style={styles.input}
        required
      />
      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        style={styles.input}
        required
      />
      <input
        type="text"
        placeholder="URL de la imagen"
        value={imagen}
        onChange={(e) => setImagen(e.target.value)}
        style={styles.input}
      />

      <button type="submit" style={styles.button}>Guardar Libro 📘</button>
    </form>
  );
};

const styles = {
  form: {
    maxWidth: "500px",
    margin: "0 auto 40px",
    padding: "20px",
    backgroundColor: "#f9fafb",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.08)",
  },
  heading: {
    marginBottom: "20px",
    textAlign: "center",
    fontWeight: "bold",
    color: "#1e3a8a",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "16px",
  },
  button: {
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%",
    fontWeight: "bold",
    fontSize: "16px",
  }
};

export default LibroForm;
