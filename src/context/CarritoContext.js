import React, { createContext, useState, useEffect } from "react";

export const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    if (usuario) {
      // 🔁 Cargar carrito desde el backend al iniciar
      fetch(`http://localhost:8080/api/carrito/usuario/${usuario.id}`)
        .then((res) => res.json())
        .then((data) => {
          // Mapear si el backend tiene estructura diferente
          const librosConCantidad = data.map((detalle) => ({
            id: detalle.libro.id,
            titulo: detalle.libro.titulo,
            precio: detalle.libro.precio,
            cantidad: detalle.cantidad,
          }));
          setCarrito(librosConCantidad);
        })
        .catch((err) => console.error("Error al cargar el carrito:", err));
    }
  }, []);

  const agregarAlCarrito = (libro) => {
    const libroExistente = carrito.find((item) => item.id === libro.id);
    if (libroExistente) {
      setCarrito((prev) =>
        prev.map((item) =>
          item.id === libro.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setCarrito((prev) => [...prev, { ...libro, cantidad: 1 }]);
    }
  };

  const eliminarDelCarrito = (idLibro) => {
    setCarrito((prev) => prev.filter((item) => item.id !== idLibro));
  };

  return (
    <CarritoContext.Provider value={{ carrito, agregarAlCarrito, eliminarDelCarrito }}>
      {children}
    </CarritoContext.Provider>
  );
};
