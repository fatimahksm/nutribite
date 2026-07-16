import React from "react";
import Navbar from "../../components/Navbar/Navbar";

import "./Allkitchens.css";
import Footer from "../../components/Footer/Footer";
import KitchenGrid from "../../components/KitchenGrid/KitchenGrid";


const Allkitchens = () => {
  return (
    <div className="explore-page">
      <Navbar />
      
      <KitchenGrid />
      
       <Footer />
    </div>
  );
};

export default Allkitchens;
