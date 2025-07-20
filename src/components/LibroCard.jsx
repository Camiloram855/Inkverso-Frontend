import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";

const LibroCard = ({ libro }) => {
  const { agregarAlCarrito } = useContext(CarritoContext);
  const navigate = useNavigate();

  const irADetalle = () => {
    navigate(`/detalle/${libro.id}`);
  };

  return (
    <div className="card cursor-pointer" onClick={irADetalle}>
      <img
        src={libro.imagen}
        alt={libro.titulo}
        className="card-img"
      />
      <div className="card-info">
        <h3>{libro.titulo}</h3>
        <p><strong>Autor:</strong> {libro.autor}</p>
        <p className="descripcion">{libro.descripcion}</p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            agregarAlCarrito(libro);
          }}
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
};

export default LibroCard;
