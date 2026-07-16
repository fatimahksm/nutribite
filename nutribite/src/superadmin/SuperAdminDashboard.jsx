import { Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Kitchens from "./pages/Kitchens";
import Meals from "./pages/Meals";
import Offers from "./pages/Offers";
import Orders from "./pages/Orders";
import Deliveries from "./pages/Deliveries";
import Analytics from "./pages/Analytics";

function SuperAdminDashboard() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="kitchens" element={<Kitchens />} />
          <Route path="meals" element={<Meals />} />
          <Route path="offers" element={<Offers />} />
          <Route path="orders" element={<Orders />} />
          <Route path="deliveries" element={<Deliveries />} />
          <Route path="analytics" element={<Analytics />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default SuperAdminDashboard;