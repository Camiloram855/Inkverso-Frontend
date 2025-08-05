import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";
import "../estilos/Checkout.css"; // importa los estilos

const Checkout = () => {
  const { carrito, limpiarCarrito } = useContext(CarritoContext);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    direccion: "",
  });

  const navigate = useNavigate();
  const total = carrito.length * 20000;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const confirmarCompra = () => {
    if (!formData.nombre || !formData.email || !formData.direccion) {
      alert("Por favor completa todos los campos.");
      return;
    }

    console.log("Compra confirmada:", {
      cliente: formData,
      libros: carrito,
      total,
    });

    alert("¡Compra realizada con éxito!");
    limpiarCarrito();
    navigate("/");
  };

  return (
    <div className="checkout-container">
      <div className="checkout-box">
        <h2 className="checkout-title">Checkout</h2>

        {carrito.length === 0 ? (
          <p className="mensaje-vacio">Tu carrito está vacío.</p>
        ) : (
          <>
            <div className="resumen">
              <h3>Resumen de Compra:</h3>
              <ul>
                {carrito.map((libro, index) => (
                  <li key={index}>
                    <strong>{libro.titulo}</strong> — {libro.autor}
                  </li>
                ))}
              </ul>
              <p className="total">Total: ${total.toLocaleString()}</p>
            </div>

            <form className="formulario">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                value={formData.nombre}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                value={formData.email}
                onChange={handleChange}
              />
              <textarea
                name="direccion"
                placeholder="Dirección de envío"
                value={formData.direccion}
                onChange={handleChange}
              ></textarea>
              <button type="button" onClick={confirmarCompra}>
                Confirmar Compra
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Checkout;
