import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Explore from "./pages/Explore/Explore";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import KitchenMenus from "./pages/KitchenMenus/KitchenMenus";
import MealList from "./pages/MealList/MealList";
import Cart from "./pages/Cart/Cart";
import Profile from "./pages/Profile/Profile";
import KitchenDashboard from "./pages/KitchenDashboard/index";
import Offers from "./pages/offers/offers";
import Allkitchens from "./pages/AllKitchens/AllKitchens";
import SuperAdminDashboard from "./superadmin/SuperAdminApp";
import SuperAdminApp from "./superadmin/SuperAdminApp";
import DriverRegister from "./pages/DriverRegister/DriverRegister";
import DriverLogin from "./pages/DriverLogin/DriverLogin";
import DriverDashboard from "./pages/DriverDashboard/DriverDashboard";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/kitchens/:id/menus" element={<KitchenMenus />} />
        <Route path="/menus/:id/meals" element={<MealList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/offers" element={<Offers/>} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/allkitchens" element={<Allkitchens/>} />
        {/* Dashboard main route */}
        <Route path="/kitchen-home" element={<KitchenDashboard />} />
        {/* Optional: Dashboard section routes */}
        <Route path="/kitchen-home/menus" element={<KitchenDashboard section="Menus" />} />
        <Route path="/kitchen-home/offers" element={<KitchenDashboard section="Offers" />} />
        <Route path="/kitchen-home/cartkitchen" element={<KitchenDashboard section="cartkitchen" />} />
        <Route path="/kitchen-home/profile" element={<KitchenDashboard section="Profile" />} />
        <Route path="/kitchen-home/meals" element={<KitchenDashboard />} />
        <Route path="/driver-register" element={<DriverRegister />} />
        <Route path="/driver" element={<DriverLogin />} />
        <Route path="/driver-dashboard" element={<DriverDashboard />} />
        <Route path="/kitchen-home/:id" element={<KitchenDashboard />} />

        {/* Super admin*/ }
        <Route path="/superadmin/*" element={<SuperAdminApp />} />

      </Routes>
    </Router>
  );
}

export default App;
