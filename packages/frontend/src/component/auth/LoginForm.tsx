import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/auth/AuthContext';
import './css/common.css';

const initForm = {
  email: '',
  password: '',
};

export const LoginForm = () => {
  const { login, isAuthenticated, loading } = useContext(AuthContext);
  const [formData, setFormData] = useState(initForm);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/chat');
    }
  }, [isAuthenticated, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login(formData.email, formData.password);
      if(isAuthenticated) {
        navigate('/chat');
      }
    } catch (error) {
      console.log('Login:', error);
      setError('Invalid credentials. Please try again.');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container">
      <h2>Login</h2>
      {error && <div className="error-message">{error}</div>}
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
