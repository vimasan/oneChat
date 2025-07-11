import { useState } from 'react';
import './RegisterForm.css';

export const RegisterForm = () => {
  const [formData, setFormData] = useState({
    alias: '',
    email: '',
    password: '',
    avatar: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="register-container">
      <h2>Crear Cuenta</h2>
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

        <button type="submit" className="register-button">
          Registrarse
        </button>
      </form>

      <div className="login-link">
        ¿Ya tienes cuenta? <a href="/login">Inicia Sesión</a>
      </div>
    </div>
  );
};
