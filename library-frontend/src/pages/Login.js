import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/library/login/", {
        username,
        password,
      });
      localStorage.setItem("token", res.data.token);
      navigate("/books"); // login success
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-wrapper">
        <div style={{ width: "100%", maxWidth: "400px", backgroundColor: "rgba(255,255,255,0.85)", padding: "20px", borderRadius: "10px" }}>
          <h3 className="mb-3 text-center">Login</h3>
          {error && <p className="text-danger">{error}</p>}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label>Username</label>
              <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label>Password</label>
              <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary w-100">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
