import React, { createContext, useState, useEffect } from "react";

export const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  const usuario = JSON.parse(localStorage.getItem("usuario"));

  // 🔁 Traer el carrito desde el backend al iniciar
  useEffect(() => {
    if (usuario && usuario.id) {
      fetch(`http://localhost:8080/api/carrito/usuario/${usuario.id}`)
        .then((res) => res.json())
        .then((data) => {
          const libros = data.detalles.map((detalle) => ({
            ...detalle.libro,
            cantidad: detalle.cantidad,
          }));
          setCarrito(libros);
        })
        .catch((err) => console.error("Error cargando el carrito:", err));
    }
  }, []);

  const agregarAlCarrito = (libro) => {
    setCarrito((prev) => [...prev, libro]);
  };

  const eliminarDelCarrito = (idLibro) => {
    setCarrito((prev) => prev.filter((libro) => libro.id !== idLibro));
  };

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};
