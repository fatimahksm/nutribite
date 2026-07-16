import React, { useEffect, useState } from "react";
import axios from "axios";
import "./OffersMeals.css";
import OfferCard from "../OfferCard/OfferCard";

const OffersMeals = ({ limit = null }) => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAllOffers = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/offers");

        const allOffers = Array.isArray(response.data.offers)
          ? response.data.offers
          : [];

        const limitedOffers = limit ? allOffers.slice(0, limit) : allOffers;

        setOffers(limitedOffers);
      } catch (err) {
        console.error("Error loading offers:", err);
        setError("Failed to load offers.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllOffers();
  }, [limit]);

  return (
    <div className="offers-section">
      <h2 className="offers-title">🔥 Special Offers</h2>

      {loading ? (
        <p>Loading offers...</p>
      ) : error ? (
        <p>{error}</p>
      ) : offers.length === 0 ? (
        <p>No offers available.</p>
      ) : (
        <div className="offers-grid">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      )}
    </div>
  );
};

export default OffersMeals;
