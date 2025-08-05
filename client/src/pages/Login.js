// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppNavbar from '../components/Navbar';

function Login() {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    let role = null;
    if (email === "test@example.com" && password === "123456") {
      role = "Admin";
    } else if (email === "analyst@example.com" && password === "123456") {
      role = "analyst";
    } else if (email === "viewer@example.com" && password === "123456") {
      role = "viewer";
    }

    if (role) {
      localStorage.setItem("user", JSON.stringify({ email, role }));
      if (role === "Admin") navigate("/admin");
      else if (role === "analyst") navigate("/analyst");
      else if (role === "viewer") navigate("/viewer");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      <AppNavbar />
      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
        <div className="card shadow-lg rounded p-4" style={{ maxWidth: "420px", width: "100%", backgroundColor: "#f9f9f9", border: "1px solid #ccc" }}>
          <h3 className="text-center mb-4" style={{ color: "#007bff" }}>🔐 GCDA Secure Login</h3>
          <form onSubmit={handleLogin}>
            <div className="form-group mb-3">
              <label className="text-muted">Email</label>
              <input
                type="email"
                className="form-control border-dark"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group mb-4">
              <label className="text-muted">Password</label>
              <input
                type="password"
                className="form-control border-dark"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button className="btn w-100" style={{ backgroundColor: "#28a745", color: "white" }} type="submit">
              Login
            </button>
          </form>
          <p className="text-center mt-3 text-secondary">
            Don’t have an account? <a href="/signup" className="text-decoration-none" style={{ color: "#17a2b8" }}>Signup here</a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
