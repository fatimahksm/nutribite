import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../../services/AuthService";
import "./Register.css";

const Register = () => {
  const [role, setRole] = useState("");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    kitchen_name: "",
    owner_name: "",
    location: "",
    description: "",
    address: "",
    phone: ""
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [logo, setLogo] = useState(null);
  const [banner, setBanner] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });

  const navigate = useNavigate();

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (form.password.length < 8) {
      setMessage({ type: "error", text: "Password must be at least 8 characters." });
      return;
    }

    if (form.password !== confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match." });
      return;
    }

    const formData = new FormData();

    try {
      if (role === "user") {
        formData.append("username", form.username);
        formData.append("email", form.email);
        formData.append("password", form.password);
        formData.append("first_name", form.first_name);
        formData.append("last_name", form.last_name);
        formData.append("address", form.address);
        formData.append("phone", form.phone);
        if (profileImage) formData.append("profile_image", profileImage);

        await AuthService.registerUser(formData);
        setMessage({ type: "success", text: "User registered successfully!" });
        setTimeout(() => navigate("/login"), 1500);
      }

      if (role === "kitchen") {
        formData.append("username", form.kitchen_name.toLowerCase().replace(/\s+/g, "_"));
        formData.append("email", form.email);
        formData.append("password", form.password);
        formData.append("kitchen_name", form.kitchen_name);
        formData.append("owner_name", form.owner_name);
        formData.append("location", form.location);
        formData.append("description", form.description);
        if (logo) formData.append("logo", logo);
        if (banner) formData.append("banner", banner);

        await AuthService.registerKitchen(formData);
        setMessage({ type: "success", text: "Kitchen registered successfully!" });
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.error || "Registration failed." });
    }
  };

  return (
    <div className="register-page">
      <div className="auth-container">
        <h2>Create an Account</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          {message.text && (
            <p className={`form-message ${message.type}`}>
              {message.text}
            </p>
          )}

          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            <option value="">Select Role</option>
            <option value="user">User</option>
            <option value="kitchen">Kitchen Owner</option>
          </select>

          {role === "user" && (
            <>
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleInput}
                required
              />
              <input
                type="text"
                name="first_name"
                placeholder="First Name"
                value={form.first_name}
                onChange={handleInput}
                required
              />
              <input
                type="text"
                name="last_name"
                placeholder="Last Name"
                value={form.last_name}
                onChange={handleInput}
                required
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleInput}
                required
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleInput}
                required
              />
              <label>Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProfileImage(e.target.files[0])}
              />
            </>
          )}

          {role === "kitchen" && (
            <>
              <input
                type="text"
                name="kitchen_name"
                placeholder="Kitchen Name"
                value={form.kitchen_name}
                onChange={handleInput}
                required
              />
              <input
                type="text"
                name="owner_name"
                placeholder="Owner Name"
                value={form.owner_name}
                onChange={handleInput}
                required
              />
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={form.location}
                onChange={handleInput}
                required
              />
              <input
                type="text"
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleInput}
                required
              />
              <label>Upload Logo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setLogo(e.target.files[0])}
              />
              <label>Upload Banner</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setBanner(e.target.files[0])}
              />
            </>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleInput}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleInput}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit">Register</button>

          <div className="auth-footer">
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
