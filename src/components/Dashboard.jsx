import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios'; 
import Header from './Header';
import Footer from './Footer';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Dashboard = () => {
    const navigate = useNavigate();

return(
    <>
        <Header/>

<div className="dashboard-container">

      <h2>Listado de Pruebas</h2>

      <div className="table-box">

        <table className="dashboard-table">

          <thead>
            <tr>
              <th>Nombre</th>
              <th>Usuario</th>
              <th>Sector</th>
              <th>Fecha Creacion</th>
              <th>Fecha Inicio</th>
              <th>Fecha Fin</th>
              <th>Estado</th>
              <th>Resultado</th>
               <th>Ver</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>Formulario T</td>
              <td>Nicolas Fernandez</td>
              <td>GODD</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>
                <span className="status-active">Vigente</span>
              </td>
              <td>
                <span className="status-expired">Fallo</span>
              </td>

              <td className="action-col">
                <button
                    className="btn-action"
                    onClick={() => navigate("/detalle/1")}                    >
                    <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </td>



            </tr>

               <tr>
              <td>Formulario T WEB</td>
              <td>Nicolas Fernandez</td>
              <td>GODD</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>
                <span className="status-active">Vigente</span>
              </td>
              <td>
                <span className="status-active">Aprobado</span>
              </td>
              <td className="action-col">
                <button className="btn-action">
                    <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </td>
            </tr>

            <tr>
              <td>Alta Docente Web</td>
              <td>Nicolas Fernandez</td>
              <td>GODD</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>
                <span className="status-active">Vigente</span>
              </td>
              <td>
                <span className="status-expired">Fallo</span>
              </td>
              <td className="action-col">
                <button className="btn-action">
                    <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </td>
            </tr>

            <tr>
              <td>Formulario T</td>
              <td>Nicolas Fernandez</td>
              <td>GODD</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>
                <span className="status-active">Vigente</span>
              </td>
              <td>
                <span className="status-expired">Fallo</span>
              </td>
              <td className="action-col">
                <button className="btn-action">
                    <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </td>
            </tr>

            <tr>
              <td>Formulario T</td>
              <td>Nicolas Fernandez</td>
              <td>GODD</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>10/01/2026</td>
              <td>
                <span className="status-active">Vigente</span>
              </td>
              <td>
                <span className="status-expired">Fallo</span>
              </td>
              <td className="action-col">
                <button className="btn-action">
                    <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>




        <Footer/>
    </>
  
)

    };

export default Dashboard;
