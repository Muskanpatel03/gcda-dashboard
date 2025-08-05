import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AppNavbar from '../components/Navbar';
import { ThemeContext } from '../context/ThemeContext'; // assuming this exists

export default function Signup() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'Viewer',
    secretKey: ''
  });

  const { theme } = useContext(ThemeContext); // for dark/light mode
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const registerRes = await axios.post('http://localhost:5000/api/auth/signup', form);
      alert(registerRes.data.msg);

      const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
        email: form.email,
        password: form.password,
      });

      const token = loginRes.data.token;
      localStorage.setItem('token', token);

      const decoded = JSON.parse(atob(token.split('.')[1]));
      const role = decoded.role;

      localStorage.setItem('user', JSON.stringify({ email: form.email, role }));

      if (role === 'Admin') {
        navigate('/admin');
      } else if (role === 'Analyst') {
        navigate('/analyst');
      } else if(role === 'Viewer') {
        navigate('/viewer');
      }

    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <>
      <AppNavbar />
      <div
        className={`container mt-4 ${theme === 'dark' ? 'bg-dark text-light' : ''}`}
        style={{ maxWidth: '500px', borderRadius: '10px', padding: '20px' }}
      >
        <h3 className="mb-3">Sign Up</h3>
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-2"
            name="email"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            className="form-control mb-2"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <select
            className="form-control mb-2"
            name="role"
            value={form.role}
            onChange={handleChange}
            required
          >
            <option value="Viewer">Viewer</option>
            <option value="Analyst">Analyst</option>
            <option value="Admin">Admin</option>
          </select>

          {(form.role === 'Admin' || form.role === 'Analyst') && (
            <input
              className="form-control mb-3"
              name="secretKey"
              placeholder="Enter Secret Key"
              type="text"
              value={form.secretKey}
              onChange={handleChange}
              required
            />
          )}

          <button className="btn btn-primary w-100" type="submit">Register</button>
        </form>
      </div>
    </>
  );
}
