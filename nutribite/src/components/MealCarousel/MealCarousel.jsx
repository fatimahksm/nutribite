import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MealCarousel.css";

const MealCarousel = ({ limit = null }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/meals", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const allMeals = Array.isArray(response.data.meals)
          ? response.data.meals
          : [];

        const minimal = allMeals
          .slice(0, limit || allMeals.length)
          .map((meal) => ({
            id: meal.id,
            name: meal.name,
            price: parseFloat(meal.price).toFixed(2),
            image_url: meal.image_url,
          }));

        setMeals(minimal);
      } catch (err) {
        console.error("Error fetching meals:", err);
        setError("Failed to load meals.");
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [limit]);

  const handleAddToCart = async (mealId) => {
    if (!user || !token) {
      setMessage("You must be logged in to add to cart.");
      setIsError(true);
      return;
    }

    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const existing = res.data.cart.find(
        (item) => item.meal_id === mealId && item.offer_id === null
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
            user_id: user.id,
            meal_id: mealId,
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

    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="carousel-section">
      <h2 className="carousel-title">Explore All Meals</h2>

      {message && (
        <p
          style={{
            color: isError ? "#c62828" : "#00B96F",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          {message}
        </p>
      )}

      {loading ? (
        <p>Loading meals...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : meals.length === 0 ? (
        <p>No meals available.</p>
      ) : (
        <div className="carousel">
          {meals.map((meal) => (
            <div className="meal-card" key={meal.id}>
              <img
                src={`http://localhost:5000${meal.image_url || "/default-meal.jpg"}`}
                alt={meal.name}
              />
              <h4>{meal.name}</h4>
              <p className="price">${meal.price}</p>
              <button className="add-to-cart-btn" onClick={() => handleAddToCart(meal.id)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MealCarousel;
