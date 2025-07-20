import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Catalogo from './components/Catalogo';
import Carrito from './pages/Carrito';
import Checkout from './pages/Checkout';
import './index.css'; 
import DetalleLibro from './components/DetalleLibro';
import ContenidoLibro from "./components/ContenidoLibro";
import { CarritoProvider } from './context/CarritoContext';

function App() {
  return (
    <CarritoProvider> {/* ✅ ENVOLVER TODA LA APP */}
      <Router>
        <Routes>
          <Route path="/" element={<Catalogo />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/detalle/:id" element={<ContenidoLibro />} />
          

        </Routes>
      </Router>
    </CarritoProvider>
  );
}

export default App;




