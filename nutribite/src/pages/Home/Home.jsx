import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import MealCarousel from "../../components/MealCarousel/MealCarousel";
import KitchenGrid from "../../components/KitchenGrid/KitchenGrid";

import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import OffersMeals from "../../components/OffersMeals/OffersMeals";

const Home = () => {
  return (
    <div className="onboarding">
      {/*  HERO SECTION with background */}
      <div className="hero-section">
        <div className="hero-overlay" />

        {/*  Reusable Navbar Component */}
        <Navbar transparent />


        {/* Hero content */}
        <main className="hero-content">
          <h1 className="title">NutriBite</h1>
          <p className="subtitle">
            Discover fresh, healthy meals made by local kitchens near you.
          </p>
          <Link to="/explore" className="onboarding-btn">
            Browse Meals
          </Link>
        </main>
      </div>

      <MealCarousel limit={4} />
      <KitchenGrid limit={2} />
      <OffersMeals limit={4} />

      <Footer />
    </div>
  );
};

export default Home;
