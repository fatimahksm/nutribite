import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import axios from "axios";
import "./Navbar.css";

const Navbar = ({ transparent }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const user_id = user?.id;

    setIsLoggedIn(!!token && !!user_id);

    if (token && user_id) {
      axios
        .get(`http://localhost:5000/api/cart/${user_id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setCartCount(res.data.cart?.length || 0);
        })
        .catch((err) => {
          console.error("Cart count error:", err.message);
        });
    }
  }, [location.pathname]); // ✅ re-run when navigating

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setDropdownOpen(false);
    navigate("/");
    window.location.reload();
  };

  return (
    <header className={`navbar ${transparent ? "navbar-transparent" : ""}`}>
      <div className="logo" onClick={() => navigate("/")}>NutriBite</div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/allkitchens">All Kitchens</Link>
        <Link to="/offers">Offers</Link>

        <div className="dropdown-wrapper">
          <button
            className="dropdown-toggle"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {isLoggedIn ? "My Account ⌄" : "Account ⌄"}
          </button>

          {dropdownOpen && (
            <div className="dropdown-menu">
              {isLoggedIn ? (
                <>
                  <Link to="/profile" onClick={() => setDropdownOpen(false)}>Profile</Link>
                  <button onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setDropdownOpen(false)}>Login</Link>
                  <Link to="/register" onClick={() => setDropdownOpen(false)}>Register</Link>
                </>
              )}
            </div>
          )}
        </div>

        {isLoggedIn && (
          <Link to="/cart" className="cart-icon">
            <FaShoppingCart />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
