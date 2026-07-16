import React, { useState } from "react";
import "./OfferCard.css";
import axios from "axios";

const OfferCard = ({ offer }) => {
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
        (item) => item.offer_id === offer.id && item.meal_id === null
      );

      if (existing) {
        await axios.put(
          `http://localhost:5000/api/cart/${existing.id}`,
          { quantity: existing.quantity + 1 },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setMessage("Offer quantity increased in cart.");
        setIsError(false);
      } else {
        await axios.post(
          "http://localhost:5000/api/cart",
          {
            user_id,
            offer_id: offer.id,
            quantity: 1,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setMessage("Offer added to cart!");
        setIsError(false);
      }
    } catch (err) {
      console.error("Cart error:", err);
      setMessage("Failed to add offer to cart.");
      setIsError(true);
    }
  };

  return (
    <div className="offer-card">
      <img
        src={`http://localhost:5000${offer.image_url || "/default-offer.jpg"}`}
        alt={offer.title}
      />
      <h4>{offer.title}</h4>
      <p className="desc">{offer.description}</p>
      <p className="price">-{parseFloat(offer.discount).toFixed(0)}% OFF</p>
      {offer.price && (
        <p className="offer-price">${parseFloat(offer.price).toFixed(2)}</p>
      )}
      <p className="kitchen-name">{offer.kitchen_name}</p>
      <button className="book-btn" onClick={handleAddToCart}>Add to Cart</button>
      {message && <p className={`feedback-text ${isError ? "error" : "success"}`}>{message}</p>}
    </div>
  );
};

export default OfferCard;
