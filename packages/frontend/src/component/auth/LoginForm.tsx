import { useState } from 'react';
import './LoginForm.css';

const initForm = {
  email: '',
  password: '',
};

export const LoginForm = () => {
  const [ formData, setFormData ] = useState(initForm);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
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
        <button type="submit" className='login-button'>Sign In</button>
      </form>
      <div className='register-link'>
        Don't have an account? <a href="/register">Register here</a>
      </div>
    </div>
  );
};
