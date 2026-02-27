import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "./DetallePrueba.css";
import { useNavigate } from 'react-router-dom';


const DetallePrueba = () => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(null);

  // Datos de ejemplo
  const pruebas = [
    {
      titulo: "Prueba 1 - Seguridad",
      respuesta: "Cumple con los protocolos establecidos.",
      estado: "aprobada"
    },
    {
      titulo: "Prueba 2 - Funcionamiento",
      respuesta: "Se detectaron fallas menores.",
      estado: "fallas"
    },
    {
      titulo: "Prueba 3 - Documentación",
      respuesta: "No cumple con los requisitos.",
      estado: "aprobada"
    },
    {
      titulo: "Prueba 4 - Verificación Final",
      respuesta: "Proceso finalizado.",
      estado: "observada"
    }
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Header />

      <div className="detalle-container">

        <h2>Detalle de Pruebas</h2>

          <button
            className="btn-back"
            onClick={() => navigate("/dashboard")}
            >
            Volver
            </button>

        <div className="accordion">

          {pruebas.map((item, index) => (

            <div key={index} className="accordion-item">

              {/* Cabecera */}
              <div
                className="accordion-header"
                onClick={() => toggle(index)}
              >

                <span>{item.titulo}</span>

                <span className={`status ${item.estado}`}>
                  {item.estado.toUpperCase()}
                </span>

              </div>

              {/* Contenido */}
              {openIndex === index && (

                <div className="accordion-body">
                  <p><strong>Respuesta:</strong></p>
                  <p>{item.respuesta}</p>
                </div>

              )}

            </div>

          ))}

        </div>

      </div>

      <Footer />
    </>
  );
};

export default DetallePrueba;