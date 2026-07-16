import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import AllMeals from "../../components/AllMeals/AllMeals";
import "./Explore.css";
import Footer from "../../components/Footer/Footer";

const Explore = () => {
  return (
    <div className="explore-page">
      <Navbar />
        <AllMeals />
       <Footer />
    </div>
  );
};

export default Explore;
