import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Catalogo from "./components/Catalogo";
import Carrito from "./pages/Carrito";
import Checkout from "./pages/Checkout";
import CarritoPage from "./pages/CarritoPage";





function App() {
  return (
    <Router>
      <div className="app-container">
        <header>
          <h1>MUNDO LIBRO.</h1>
          <p>LIBROS DE DESARROLLO PERSONAL.</p>
        <nav>
          <Link to="/">Inicio</Link> |{" "}
          <Link to="/catalogo">Catálogo</Link> |{" "}
          <Link to="/carrito">🛒 Carrito ({cantidad})</Link> |{" "}
          <Link to="/checkout">🧾 Checkout</Link>
        </nav>

        </header>

        <main style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Catalogo />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/carrito" element={<CarritoPage />} />
            
            
          </Routes>
        </main>

        <footer>
          <p>&copy; 2025 Librería Ares. Todos los derechos reservados.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
