import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const DetalleLibro = () => {
  const { id } = useParams();
  const [libro, setLibro] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/libros/${id}`)
      .then((res) => res.json())
      .then((data) => setLibro(data))
      .catch((err) => console.error("Error al obtener el libro:", err));
  }, [id]);

  if (!libro) return <p className="text-center">Cargando libro...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-xl mt-8">
      <img src={libro.imagen} alt={libro.titulo} className="w-full h-80 object-cover rounded-md" />
      <h1 className="text-3xl font-bold mt-4">{libro.titulo}</h1>
      <h2 className="text-xl text-gray-600">{libro.autor}</h2>
      <p className="mt-4 text-gray-700">{libro.descripcion}</p>
    </div>
  );
};

export default DetalleLibro;
