import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext"; // 👈 Importa el contexto

const Checkout = () => {
  const { carrito, limpiarCarrito } = useContext(CarritoContext); // 👈 Usa el contexto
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

    console.log("✅ Compra confirmada:", {
      cliente: formData,
      libros: carrito,
      total,
    });

    alert("🎉 ¡Compra realizada con éxito!");
    limpiarCarrito(); // 👈 Limpia el contexto Y el localStorage
    navigate("/");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">🧾 Checkout</h2>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <div className="mb-6">
            <h3 className="text-lg font-semibold">Resumen de Compra:</h3>
            <ul className="list-disc ml-5">
              {carrito.map((libro, i) => (
                <li key={i}>
                  {libro.titulo} - {libro.autor}
                </li>
              ))}
            </ul>
            <p className="mt-2 font-bold">Total: ${total.toLocaleString()}</p>
          </div>

          <form className="space-y-4">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre completo"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
            <textarea
              name="direccion"
              placeholder="Dirección de envío"
              value={formData.direccion}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />

            <button
              type="button"
              onClick={confirmarCompra}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Confirmar Compra
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default Checkout;
