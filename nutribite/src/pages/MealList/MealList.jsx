import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./MealList.css";
import MealCard from "../../components/MealCard/MealCard";
import OfferCard from "../../components/OfferCard/OfferCard";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const MealList = () => {
  const { id } = useParams();
  const [meals, setMeals] = useState([]);
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [dietType, setDietType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(50);
  const [maxCalories, setMaxCalories] = useState(1000);
  const [loading, setLoading] = useState(true);
  const [menuTitle, setMenuTitle] = useState("");
  const [error, setError] = useState("");

  const timeoutRef = useRef(null); // 🆕 To manage error timeout

  useEffect(() => {
    const fetchMealsAndOffers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`http://localhost:5000/api/meals/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.data.meals || [];
        setMeals(data);
        setFilteredMeals(data);
        setMenuTitle(`Meals for Menu `);
      } catch (err) {
        console.error("Error fetching meals or offers:", err);
        setError("Failed to load meals. Please try again.");

        // 🆕 Clear any existing timeout and set a new one
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
          setError("");
          timeoutRef.current = null;
        }, 3000);
      } finally {
        setLoading(false);
      }
    };

    fetchMealsAndOffers();
  }, [id]);

  // 🧹 Clear timeout when component unmounts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const result = meals.filter((meal) => {
      const matchName = meal.name.toLowerCase().includes(search.toLowerCase());
      const matchDiet = dietType === "All" || meal.diet_type === dietType;
      const matchPrice = parseFloat(meal.price) <= maxPrice;
      const matchCalories = parseInt(meal.calories) <= maxCalories;
      return matchName && matchDiet && matchPrice && matchCalories;
    });
    setFilteredMeals(result);
  }, [search, dietType, maxPrice, maxCalories, meals]);

  const dietTypes = ["All", ...new Set(meals.map((m) => m.diet_type).filter(Boolean))];

  return (
    <div>
      <Navbar/>
    <div className="meal-list-wrapper">
      <header className="meal-list-header">
        <h1>{loading ? "Loading..." : menuTitle}</h1>
        <p>Filter by name, diet, calories, or price</p>

        <div className="meal-filters">
          <input
            type="text"
            placeholder="Search meals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={dietType} onChange={(e) => setDietType(e.target.value)}>
            {dietTypes.map((type, i) => (
              <option key={i} value={type}>{type}</option>
            ))}
          </select>

          <div className="slider-group">
            <label>Max Price: ${maxPrice}</label>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <div className="slider-group">
            <label>Max Calories: {maxCalories}</label>
            <input
              type="range"
              min="0"
              max="2000"
              step="50"
              value={maxCalories}
              onChange={(e) => setMaxCalories(e.target.value)}
            />
          </div>
        </div>
      </header>

      {error && <p className="error-message">{error}</p>} {/* 🆕 Error display */}

      {loading ? (
        <p className="loading-message">Loading meals...</p>
      ) : filteredMeals.length === 0 ? (
        <p className="loading-message">No meals match your filters.</p>
      ) : (
        <div className={`meal-grid ${filteredMeals.length === 1 ? "single-meal" : ""}`}>
          {filteredMeals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>
      )}
    </div>
    <Footer />
    </div>
  );
};

export default MealList;
