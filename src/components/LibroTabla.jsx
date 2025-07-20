import React from "react";

const LibroTabla = ({ libros = [], onEliminar }) => {
  const eliminarLibro = async (id) => {
    const confirmacion = window.confirm("¿Estás seguro de eliminar este libro?");
    if (!confirmacion) return;

    try {
      await fetch(`http://localhost:8080/libros/${id}`, {
        method: "DELETE",
      });
      onEliminar();
    } catch (error) {
      console.error("❌ Error al eliminar:", error);
    }
  };

  return (
    <div style={styles.wrapper}>
      <h3 style={styles.heading}>📋 Lista de Libros</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {libros.map((libro) => (
            <tr key={libro.id}>
              <td>{libro.titulo}</td>
              <td>{libro.autor}</td>
              <td>{libro.descripcion}</td>
              <td>
                <button onClick={() => eliminarLibro(libro.id)} style={styles.deleteBtn}>
                  🗑️ Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  wrapper: {
    marginTop: "40px",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.08)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "bold",
    color: "#1e3a8a",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  deleteBtn: {
    backgroundColor: "#ef4444",
    color: "#fff",
    padding: "6px 12px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
  },
};

export default LibroTabla;
