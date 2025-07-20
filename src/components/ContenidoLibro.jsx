import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";
import "./ContenidoLibro.css";

const ContenidoLibro = () => {
  const { id } = useParams();
  const [libro, setLibro] = useState(null);
  const { agregarAlCarrito } = useContext(CarritoContext);
  const navigate = useNavigate(); // 🔁 Para redirigir al carrito

  useEffect(() => {
    fetch(`http://localhost:8080/libros/${id}`)
      .then((res) => res.json())
      .then((data) => {
        data.precio = 20000; // 📌 Precio fijo
        setLibro(data);
      })
      .catch((error) => console.error("Error al cargar el libro:", error));
  }, [id]);

  if (!libro) return <div className="cargando">Cargando libro...</div>;

  return (
    <div className="detalle-libro">
      <img src={libro.imagen} alt={libro.titulo} className="detalle-img" />
      <div className="detalle-info">
        <h2>{libro.titulo}</h2>
        <p><strong>Autor:</strong> {libro.autor}</p>
        <p><strong>Descripción:</strong> {libro.descripcion}</p>
        <p><strong>Precio:</strong> ${libro.precio.toLocaleString()}</p>

        <button onClick={() => agregarAlCarrito(libro)}>
          Agregar al carrito
        </button>

        <button
          onClick={() => navigate("/carrito")}
          style={{ marginLeft: "10px", backgroundColor: "#4CAF50", color: "white", padding: "10px", borderRadius: "5px", border: "none", cursor: "pointer" }}
        >
          Ir al carrito
        </button>
      </div>
    </div>
  );
};

export default ContenidoLibro;
