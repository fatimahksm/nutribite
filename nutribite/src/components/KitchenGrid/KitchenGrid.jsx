import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./KitchenGrid.css";
import axios from "axios";

const KitchenGrid = ({ limit = null }) => {
  const [kitchens, setKitchens] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef();
  const navigate = useNavigate();
  const defaultImage = "https://via.placeholder.com/400x200?text=No+Image";

  useEffect(() => {
    const fetchKitchens = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/kitchens", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const fetched = response.data.kitchens || [];
        const sliced = limit ? fetched.slice(0, limit) : fetched;
        setKitchens(sliced);
      } catch (err) {
        console.error("Error loading kitchens:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchKitchens();
  }, [limit]);

  return (
    <div className="kitchen-grid-section">
      <h2 className="kitchen-title">Browse Kitchens</h2>

      {loading ? (
        <p>Loading kitchens...</p>
      ) : kitchens.length === 0 ? (
        <p>No kitchens available.</p>
      ) : kitchens.length === 1 ? (
        <div
          className="single-kitchen-card"
          onClick={() => navigate(`/kitchens/${kitchens[0].id}/menus`)}
        >
          <img
            src={
              kitchens[0].image_url
                ? `http://localhost:5000${kitchens[0].image_url}`
                : defaultImage
            }
            alt={kitchens[0].name}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = defaultImage;
            }}
          />
          <h3>{kitchens[0].name}</h3>
        </div>
      ) : (
        <div className="carousel-container">
          <div className="kitchen-carousel" ref={scrollRef}>
            <div className="kitchen-grid">
              {kitchens.map((kitchen) => (
                <div
                  className="kitchen-card"
                  key={kitchen.id}
                  onClick={() => navigate(`/kitchens/${kitchen.id}/menus`)}
                >
                  <img
                    src={
                      kitchen.image_url
                        ? `http://localhost:5000${kitchen.image_url}`
                        : defaultImage
                    }
                    alt={kitchen.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = defaultImage;
                    }}
                  />
                  <p>{kitchen.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KitchenGrid;
