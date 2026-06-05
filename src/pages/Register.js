import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isValid =
    form.fullName.trim() !== '' &&
    form.phone.trim() !== '' &&
    form.email.trim() !== '' &&
    form.password.trim() !== '';

  const handleSubmit = () => {
    if (isValid) {
      navigate('/account');
    }
  };

  return (
    <div className="screen">
      <div className="auth-header">
        <h1 className="auth-title">
          Create your<br />PopX account
        </h1>
      </div>

      <div className="form-section">
        <div className="form-group">
          <label className="form-label">Full Name*</label>
          <input
            className="form-input"
            type="text"
            name="fullName"
            placeholder="Marry Doe"
            value={form.fullName}
            onChange={handleChange}
            autoComplete="name"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Phone number*</label>
          <input
            className="form-input"
            type="tel"
            name="phone"
            placeholder="Marry Doe"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email address*</label>
          <input
            className="form-input"
            type="email"
            name="email"
            placeholder="Marry Doe"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password *</label>
          <input
            className="form-input"
            type="password"
            name="password"
            placeholder="Marry Doe"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Company name</label>
          <input
            className="form-input"
            type="text"
            name="company"
            placeholder="Marry Doe"
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <p className="radio-question">Are you an Agency?*</p>
        <div className="radio-group">
          <label className="radio-option">
            <input
              type="radio"
              name="isAgency"
              value="yes"
              checked={form.isAgency === 'yes'}
              onChange={handleChange}
            />
            Yes
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="isAgency"
              value="no"
              checked={form.isAgency === 'no'}
              onChange={handleChange}
            />
            No
          </label>
        </div>
      </div>

      <div className="form-bottom">
        <button
          className={`btn ${isValid ? 'btn-primary' : 'btn-disabled'}`}
          onClick={handleSubmit}
          disabled={!isValid}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Register;
