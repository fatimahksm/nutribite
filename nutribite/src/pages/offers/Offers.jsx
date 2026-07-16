import React from "react";
import Navbar from "../../components/Navbar/Navbar";

import "./Offers.css";
import Footer from "../../components/Footer/Footer";
import OffersMeals from "../../components/OffersMeals/OffersMeals";

const Offers = () => {
  return (
    <div className="explore-page">
      <Navbar />
      <OffersMeals />
       <Footer />
    </div>
  );
};

export default Offers;
