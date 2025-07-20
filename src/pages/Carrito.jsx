// src/pages/Carrito.jsx
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";

const Carrito = () => {
  const { carrito, eliminarDelCarrito } = useContext(CarritoContext);
  const navigate = useNavigate();

  const total = carrito.length * 20000; // reemplaza con libro.precio si lo tienes

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "15px" }}>
        🛒 Carrito de Compras
      </h2>

      {carrito.length === 0 ? (
        <p>No hay libros en el carrito.</p>
      ) : (
        <div>
          {carrito.map((libro, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                marginBottom: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <strong>{libro.titulo}</strong> - {libro.autor}
              </div>
              <button
                onClick={() => eliminarDelCarrito(index)}
                style={{
                  backgroundColor: "#dc3545",
                  color: "#fff",
                  border: "none",
                  padding: "6px 12px",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                Eliminar
              </button>
            </div>
          ))}

          <div style={{ textAlign: "right", marginTop: "20px" }}>
            <p style={{ fontSize: "20px", fontWeight: "bold" }}>
              Total: ${total.toLocaleString()}
            </p>
            <button
              onClick={() => navigate("/checkout")}
              style={{
                marginTop: "10px",
                backgroundColor: "#28a745",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Ir al Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Carrito;
