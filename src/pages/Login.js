import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isValid = form.email.trim() !== '' && form.password.trim() !== '';

  const handleLogin = () => {
    if (isValid) {
      navigate('/account');
    }
  };

  return (
    <div className="screen">
      <div className="auth-header">
        <h1 className="auth-title">
          Signin to your<br />PopX account
        </h1>
        <p className="auth-subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>

      <div className="form-section">
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            className="form-input"
            type="email"
            name="email"
            placeholder="Enter email address"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            type="password"
            name="password"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
        </div>

        <button
          className={`btn ${isValid ? 'btn-primary' : 'btn-disabled'}`}
          onClick={handleLogin}
          disabled={!isValid}
        >
          Login
        </button>

        <div className="login-link-wrap">
          <p className="login-link">
            Don't have an account?{' '}
            <span onClick={() => navigate('/register')}>Create Account</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
