import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../../services/authService';
import './css/RegisterForm.css';
import './css/common.css';

export const RegisterForm = () => {
  const [formData, setFormData] = useState({
    alias: '',
    email: '',
    password: '',
    avatar: null as File | null,
  });

  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append('alias', formData.alias);
    data.append('email', formData.email);
    data.append('password', formData.password);
    if (formData.avatar) {
      data.append('avatar', formData.avatar || '');
    }

    try {
      await register(data);
      navigate('/login');
    } catch (error) {
      setError(true);
      console.error('Registration failed:', error);
    }


  };

  return (
    <div className="container">
      <h2>Crear Cuenta</h2>
      { error && <div className='error-message'>Error al crear la cuenta</div> }
      <form onSubmit={handleSubmit}>
        {/* Campo Alias */}
        <div className="form-group">
          <label>Nombre de usuario:</label>
          <input
            type="text"
            placeholder="Tu alias único"
            value={formData.alias}
            onChange={(e) =>
              setFormData({ ...formData, alias: e.target.value })
            }
          />
        </div>

        {/* Campo Email */}
        <div className="form-group">
          <label>Correo electrónico:</label>
          <input
            type="email"
            placeholder="tucorreo@ejemplo.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>

        {/* Campo Contraseña */}
        <div className="form-group">
          <label>Contraseña:</label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
        </div>

        {/* Subida de Avatar */}
        <div className="avatar-upload">
          <label className="custom-file-upload">
            <input
              id="avatar-input"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  avatar: e.target.files?.[0] || null,
                })
              }
            />
            {formData.avatar ? 'Cambiar Avatar' : 'Seleccionar Avatar'}
          </label>
          {formData.avatar && (
            <div className="avatar-preview">
              <img
                src={URL.createObjectURL(formData.avatar)}
                alt="Vista previa del avatar"
              />
            </div>
          )}
        </div>

        <button type="submit" className="main-button">
          Registrarse
        </button>
      </form>

      <div className="main-link">
        ¿Ya tienes cuenta? <a href="/login">Inicia Sesión</a>
      </div>
    </div>
  );
};
