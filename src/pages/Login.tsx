import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Aquí iría la lógica de autenticación con tu backend
    // Por ahora es una simulación
    try {
      // TODO: Conectar con el endpoint real de login
      // const response = await authService.login({ email: username, password });
      
      // Simulación de login exitoso
      if (username && password) {
        // Guardar token (simulado)
        localStorage.setItem('token', 'fake-token');
        localStorage.setItem('user', JSON.stringify({ name: username }));
        navigate('/dashboard');
      } else {
        setError('Por favor ingresa usuario y contraseña');
      }
    } catch (err) {
      setError('Credenciales incorrectas. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="icon-container">
          <span>;D</span>
        </div>
        
        <div className="login-title">
          <h1>Buenos dias</h1>
          <p className="subtitle">Tu espacio de relajacion</p>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingresa tu usuario"
              required
            />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>

          <div className="forgot-password">
            <a href="#">¿Olvidaste tu contraseña?</a>
          </div>

          <button 
            type="submit" 
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>

          <div className="divider">
            <span>o</span>
          </div>

          <div className="register-link">
            ¿No tienes cuenta? <Link to="/register">Registrate aquí</Link>
          </div>
        </form>
      </div>
    </div>
  );
};