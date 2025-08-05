import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";

// 👇 Agrega esta función aquí
const guardarCarritoEnBackend = async (idUsuario, libro) => {
  try {
    const response = await fetch("http://localhost:8080/api/carrito/agregar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idUsuario: idUsuario,
        idLibro: libro.id,
        cantidad: 1 
      }),
    });

    if (!response.ok) throw new Error("Error al guardar el carrito");

    const data = await response.json();
    console.log("✅ Carrito registrado:", data);
  } catch (error) {
    console.error("🚨 Error en la petición:", error);
  }
};

const LibroCard = ({ libro }) => {
  const { agregarAlCarrito } = useContext(CarritoContext);
  const navigate = useNavigate();

  const irADetalle = () => {
    navigate(`/detalle/${libro.id}`);
  };

  return (
    <div className="card cursor-pointer" onClick={irADetalle}>
      <img src={libro.imagen} alt={libro.titulo} className="card-img" />
      <div className="card-info">
        <h3>{libro.titulo}</h3>
        <p><strong>Autor:</strong> {libro.autor}</p>
        <p className="descripcion">{libro.descripcion}</p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            agregarAlCarrito(libro);

            const usuario = JSON.parse(localStorage.getItem("usuario"));

            if (usuario && usuario.id) {
              guardarCarritoEnBackend(usuario.id, libro);
            } else {
              alert("⚠️ Debes iniciar sesión para agregar al carrito.");
            }
          }}
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
};

export default LibroCard;
