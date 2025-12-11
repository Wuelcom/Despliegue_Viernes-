import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="logo-circle"></div>
        <nav className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#programas">Programas</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Servicio Nacional de Aprendizaje</h1>
        <h2>Centro de Gestión, Mercado, Logistica y Tecnologias de la Información</h2>
        <h3>Bogotá</h3>
      </section>

      {/* Programs Grid */}
      <section className="programs-section" id="programas">
        <div className="grid-container">
          <div className="program-card">Adso</div>
          <div className="program-card">Redes de Datos</div>
          <div className="program-card">Animación 3D</div>
          <div className="program-card">Logística</div>
          <div className="program-card">Mercadeo</div>
          <div className="program-card">Sistemas</div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-section" id="contacto">
        <div className="contact-form">
          <h2>Formulario de contacto</h2>
          <form>
            <div className="form-group">
              <label htmlFor="nombre">Nombre:</label>
              <input type="text" id="nombre" placeholder="Tu nombre" />
            </div>
            <div className="form-group">
              <label htmlFor="correo">Correo:</label>
              <input type="email" id="correo" placeholder="Tu correo" />
            </div>
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje:</label>
              <textarea id="mensaje" placeholder="Escribe tu mensaje"></textarea>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default App;
