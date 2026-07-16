import React, { useEffect, useState } from "react";
import "./AllMeals.css";
import axios from "axios";
import Slider from "react-slick";
import MealCard from "../MealCard/MealCard";

const AllMeals = () => {
  const [meals, setMeals] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [categories, setCategories] = useState(["All"]);
  const [loading, setLoading] = useState(true);
  const [maxPrice, setMaxPrice] = useState(50);
  const [maxCalories, setMaxCalories] = useState(1000);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/meals", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const fetchedMeals = res.data.meals;
        setMeals(fetchedMeals);

        const uniqueCategories = [
          "All",
          ...new Set(fetchedMeals.map((m) => m.diet_type || "General")),
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Failed to fetch meals:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, []);

  const filteredMeals = meals.filter((meal) => {
    const matchCategory = activeCategory === "All" || meal.diet_type === activeCategory;
    const matchSearch = meal.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchPrice = parseFloat(meal.price) <= maxPrice;
    const matchCalories = parseInt(meal.calories) <= maxCalories;
    return matchCategory && matchSearch && matchPrice && matchCalories;
  });

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: Math.min(3, filteredMeals.length),
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: Math.min(2, filteredMeals.length) },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="all-meals-section">
      <h2 className="meals-title">Explore Healthy Meals</h2>

      <div className="meal-filter-container">
        <input
          type="text"
          placeholder="Search meals..."
          className="meal-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="meal-categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`meal-tab ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="advanced-filters">
          <div className="slider-group">
            <label>Max Price: <strong>${maxPrice}</strong></label>
            <input
              type="range"
              min="0"
              max="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <div className="slider-group">
            <label>Max Calories: <strong>{maxCalories}</strong></label>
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
      </div>

      {loading ? (
        <p>Loading meals...</p>
      ) : filteredMeals.length === 0 ? (
        <p>No meals found.</p>
      ) : filteredMeals.length === 1 ? (
        <div className="meal-grid-single">
          <MealCard meal={filteredMeals[0]} />
        </div>
      ) : (
        <Slider {...sliderSettings}>
          {filteredMeals.map((meal) => (
            <div key={meal.id} className="slider-meal-wrapper">
              <MealCard meal={meal} />
            </div>
          ))}
        </Slider>
      )}
    </div>
  );
};

export default AllMeals;
