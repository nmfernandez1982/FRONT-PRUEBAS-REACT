import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios'; 
import Header from './Header';
import Footer from './Footer';


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); 


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await axios.get('/sanctum/csrf-cookie'); 
      const response = await axios.post('/api/login', { email, password });
      localStorage.setItem('token', response.data.token); 
      navigate('/dashboard'); 

    } 
    catch (error) 
    {
      console.error('Error en el login:', error);
      if (error.response && error.response.data) 
      {       
        setError(error.response.data.message || 'Ocurrió un error en el servidor');
      } 
      else 
      {      
        setError('Error al conectar con el servidor. Intenta nuevamente.');
      }
    } 
    finally 
    {
      setLoading(false);
    }
  };

  return (
    <>
    <Header/>
    <div className="login-page">
    <div className="login-box">

      <h2>Iniciar Sesión</h2>
      

      <form onSubmit={handleSubmit}>

        <div className="login-row">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="login-row">
          <label>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <div className="login-error">
            <p>{error}</p>
          </div>
        )}

        <button
          type="submit"
          className="login-btn"
          disabled={loading}
        >
          {loading ? 'Cargando...' : 'Iniciar Sesión'}
        </button>

      </form>

    </div>

   
  </div>
   <Footer/>
   </>
  );
};

export default Login;
