import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../../services/AuthService";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [message, setMessage] = useState({ type: "", text: "" });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
  
    try {
      const res = await AuthService.login({ email, password, role });
  
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
  
      setMessage({ type: "success", text: "Login successful!" });
  
      // Redirect based on role
      setTimeout(() => {
        if (role === "kitchen") {
          navigate("/kitchen-home");
        } else {
          navigate("/");
        }
      }, 1500);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.error || "Login failed.",
      });
    }
  };
  

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Login to NutriBite</h2>
        <form className="auth-form" onSubmit={handleLogin}>
          {message.text && (
            <p className={`form-message ${message.type}`}>{message.text}</p>
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="kitchen">Kitchen</option>
          </select>

          <button type="submit">Login</button>

          <div className="auth-footer">
            <p>
              Don't have an account? <a href="/register">Register</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
