import { useState } from 'react';
import './common.css';

const initForm = {
  email: '',
  password: '',
};

export const LoginForm = () => {
  const [formData, setFormData] = useState(initForm);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="tucorreo@ejemplo.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
        </div>
        <button type="submit" className="main-button">
          Sign In
        </button>
      </form>
      <div className="main-link">
        Don't have an account? <a href="/register">Register here</a>
      </div>
    </div>
  );
};
