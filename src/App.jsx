import { Routes, Route } from "react-router-dom";

import Inicio from "./components/Inicio";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import DetallePrueba from "./components/DetallePrueba";


function App() {
  return (
    <Routes>
      {/* Página principal */}
      <Route path="/" element={<Inicio />} />

      {/* Login */}
      <Route path="/login" element={<Login />} /> 

         <Route path="/dashboard" element={<Dashboard />} /> 
         <Route path="/detalle/:id" element={<DetallePrueba />} />
    </Routes>
  );
}

export default App;