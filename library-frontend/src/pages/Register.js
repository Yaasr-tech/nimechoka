import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api";

const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("users/", { username, email, password });
      // Baada ya kusajili, mpeleke login
      navigate("/login");
    } catch (err) {
      setError("Registration failed. Check inputs or if user exists.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-wrapper">
        <div style={{ width: "100%", maxWidth: "400px", backgroundColor: "rgba(255,255,255,0.85)", padding: "20px", borderRadius: "10px" }}>
          <h3 className="mb-3 text-center">Register</h3>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <label>Username</label>
              <input className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label>Email</label>
              <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label>Password</label>
              <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-success w-100" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
