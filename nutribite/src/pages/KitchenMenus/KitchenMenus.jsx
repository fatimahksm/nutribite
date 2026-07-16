import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./KitchenMenus.css";
import OfferCard from "../../components/OfferCard/OfferCard";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const KitchenMenus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [kitchenName, setKitchenName] = useState("");
  const [menus, setMenus] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        // Fetch all kitchens
        const kitchenRes = await axios.get("http://localhost:5000/api/kitchens", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const kitchen = kitchenRes.data.kitchens.find((k) => k.id === parseInt(id));
        setKitchenName(kitchen?.name || "Unknown Kitchen");

        // Fetch menus for this kitchen
        const menuRes = await axios.get(`http://localhost:5000/api/menus/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMenus(menuRes.data.menus || []);

        // Fetch offers for this kitchen
        if (kitchen?.id) {
          const offerRes = await axios.get(`http://localhost:5000/api/offers/${kitchen.id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setOffers(offerRes.data.offers || []);
        }
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return (
    <div>
      <Navbar />
    <div className="kitchen-menus-wrapper">
      
      <header className="kitchen-menus-header">
        <h1>Menus by <span>{kitchenName}</span></h1>
        <p>Explore all curated meal menus from this kitchen</p>
      </header>

      {loading ? (
        <p className="loading-message">Loading menus...</p>
      ) : menus.length === 0 ? (
        <p className="loading-message">No menus available.</p>
      ) : (
        <div className="menus-grid">
          {menus.map((menu) => (
            <div key={menu.id} className="menu-glass-card">
              <div className="menu-glass-header">
                <h2>{menu.title}</h2>
              </div>
              <div className="menu-glass-body">
                <p className="menu-desc">{menu.description || "No description available."}</p>
                <ul className="menu-meta">
                 
                  <li><strong>Created:</strong> {new Date(menu.created_at).toLocaleDateString()}</li>
                </ul>
              </div>
              <div className="menu-glass-footer">
                <button onClick={() => navigate(`/menus/${menu.id}/meals`)}>
                  View Meals →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {offers.length > 0 && (
        <div className="kitchen-offers-wrapper">
          <h2 className="kitchen-offers-title"> Special Offers</h2>
          <div className="offers-grid">
            {offers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
      )}

      
    </div>
    <Footer />
    </div>
  );
};

export default KitchenMenus;
