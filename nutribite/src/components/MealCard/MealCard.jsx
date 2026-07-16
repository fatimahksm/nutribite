import React, { useState } from "react";
import "./MealCard.css";
import axios from "axios";

const MealCard = ({ meal }) => {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));
    const user_id = user?.id;

    if (!token || !user_id) {
      setMessage("You must be logged in to add items to cart.");
      setIsError(true);
      return;
    }

    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${user_id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const existing = res.data.cart.find(
        (item) => item.meal_id === meal.id && item.offer_id === null
      );

      if (existing) {
        await axios.put(
          `http://localhost:5000/api/cart/${existing.id}`,
          { quantity: existing.quantity + 1 },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setMessage("Meal quantity increased in cart.");
        setIsError(false);
      } else {
        await axios.post(
          "http://localhost:5000/api/cart",
          {
            user_id,
            meal_id: meal.id,
            quantity: 1,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setMessage("Meal added to cart!");
        setIsError(false);
      }
    } catch (err) {
      console.error("Cart error:", err);
      setMessage("Failed to add meal to cart.");
      setIsError(true);
    }
  };

  return (
    <div className="meal-card">
      <img
        src={`http://localhost:5000${meal.image_url}`}
        alt={meal.name}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://via.placeholder.com/300x180?text=No+Image";
        }}
      />
      <div className="meal-content">
        <h3>{meal.name}</h3>
        <p className="meal-desc">{meal.description}</p>
        <div className="meal-tags">
          <span>{meal.diet_type || "General"}</span>
          <span>{meal.calories} kcal</span>
        </div>
        <p className="meal-price">${meal.price}</p>
        <button className="book-btn" onClick={handleAddToCart}>Add to Cart</button>
        {message && <p className={`feedback-text ${isError ? "error" : "success"}`}>{message}</p>}
      </div>
    </div>
  );
};

export default MealCard;
