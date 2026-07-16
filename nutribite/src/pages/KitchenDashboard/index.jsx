import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  AppBar,
  Typography,
  CssBaseline,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  ListItemIcon,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import HomeIcon from "@mui/icons-material/Home";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardHome from "./DashboardHome";
import MenuManager from "./MenuManager";
import OfferManager from "./OfferManager";
import ProfileSettings from "./ProfileSettings";

import MealManager from "./MealManager"; 
import { useNavigate, useLocation } from "react-router-dom";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import BusinessCartAnalytics from './CartSummary';

const drawerWidth = 240;
const collapsedWidth = 70;
const green = "#4caf50";

const menuItems = [
  { text: "Home", icon: <HomeIcon /> },
  { text: "Menus", icon: <RestaurantMenuIcon /> },
  { text: "Meals", icon: <FastfoodIcon /> }, // <-- Meals in sidebar
  { text: "Offers", icon: <LocalOfferIcon /> },
  { text: "cartkitchen", icon: <ShoppingCartIcon />, label: "Cart" },
  { text: "Profile", icon: <PersonIcon /> },
];

const KitchenDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});
  const [selected, setSelected] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [logoutOpen, setLogoutOpen] = useState(false);

  // Sync selected section with URL
  useEffect(() => {
    if (location.pathname.endsWith("/menus")) setSelected("Menus");
    else if (location.pathname.endsWith("/meals")) setSelected("Meals"); 
    else if (location.pathname.endsWith("/offers")) setSelected("Offers");
    else if (location.pathname.endsWith("/cartkitchen")) setSelected("cartkitchen");
    else if (location.pathname.endsWith("/profile")) setSelected("Profile");
    else setSelected("Home");
  }, [location.pathname]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/kitchens/dashboard-stats", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
      } catch {
        setStats({ menus: 0, meals: 0, offers: 0, cartItems: 0 });
      }
    };
    fetchStats();
  }, []);

  const handleSidebarToggle = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const renderContent = () => {
    switch (selected) {
      case "Menus":
        return <MenuManager />;
      case "Meals":
        return <MealManager />; // <-- Meals content
      case "Offers":
        return <OfferManager />;
      case "cartkitchen":
        return <BusinessCartAnalytics/>;
      case "Profile":
        return <ProfileSettings />;
      default:
        return <DashboardHome stats={stats} />;
    }
  };

  const drawer = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#f8fafb",
        overflow: "hidden",
        borderRadius: 0,
        borderRight: "1px solid #e0e0e0",
        boxShadow: 0,
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          display: "flex",
          justifyContent: sidebarOpen ? "space-between" : "center",
          px: 2,
          minHeight: 64,
          bgcolor: green,
          color: "#fff",
          borderRadius: 0,
        }}
      >
        {sidebarOpen && (
          <Typography variant="h6" noWrap fontWeight="bold">
            Kitchen
          </Typography>
        )}
        <IconButton
          onClick={handleSidebarToggle}
          sx={{
            color: "#fff",
            ml: sidebarOpen ? 0 : "auto",
            transition: "transform 0.2s",
            "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
          }}
          size="large"
        >
          <ChevronLeftIcon
            sx={{
              transform: sidebarOpen ? "rotate(0deg)" : "rotate(180deg)",
              transition: "transform 0.2s",
            }}
          />
        </IconButton>
      </Toolbar>
      <List sx={{ mt: 1 }}>
        {menuItems.map(({ text, icon, label }) => (
          <ListItem key={text} disablePadding sx={{ display: "block" }}>
            <Tooltip title={sidebarOpen ? "" : (label || text)} placement="right">
              <ListItemButton
                selected={selected === text}
                onClick={() => {
                  switch (text) {
                    case "Menus":
                      navigate("/kitchen-home/menus");
                      break;
                    case "Meals":
                      navigate("/kitchen-home/meals"); // <-- Meals navigation
                      break;
                    case "Offers":
                      navigate("/kitchen-home/offers");
                      break;
                    case "cartkitchen":
                      navigate("/kitchen-home/cartkitchen");
                      break;
                    case "Profile":
                      navigate("/kitchen-home/profile");
                      break;
                    default:
                      navigate("/kitchen-home");
                  }
                }}
                sx={{
                  minHeight: 48,
                  justifyContent: sidebarOpen ? "flex-start" : "center",
                  px: 2.5,
                  borderRadius: 2,
                  mb: 0.5,
                  transition: "background 0.2s, border-left 0.2s",
                  ...(selected === text && {
                    bgcolor: "#e8f5e9",
                    borderLeft: `4px solid ${green}`,
                    fontWeight: "bold",
                  }),
                  "&:hover": {
                    bgcolor: "#f1f8e9",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: sidebarOpen ? 2 : "auto",
                    color: selected === text ? green : "#757575",
                    transition: "color 0.2s",
                  }}
                >
                  {icon}
                </ListItemIcon>
                <ListItemText
                  primary={label || text}
                  sx={{
                    opacity: sidebarOpen ? 1 : 0,
                    transition: "opacity 0.3s",
                    fontWeight: selected === text ? "bold" : "normal",
                  }}
                />
              </ListItemButton>
            </Tooltip>
          </ListItem>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      {/* Log Out Button at the bottom */}
      <Box sx={{ p: 2, pb: 2 }}>
        <Button
          variant="outlined"
          color="error"
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={() => setLogoutOpen(true)}
          sx={{
            borderColor: "#f44336",
            color: "#f44336",
            fontWeight: 600,
            borderRadius: 2,
            textTransform: "none",
            fontSize: 16,
            py: 1,
            bgcolor: "#fff",
            boxShadow: "none",
            justifyContent: sidebarOpen ? "flex-start" : "center",
            minWidth: 0,
            px: sidebarOpen ? 2 : 1.5,
            "& .MuiButton-startIcon": {
              marginRight: sidebarOpen ? 8 : 0,
            },
            "&:hover": {
              bgcolor: "#f44336",
              color: "#fff",
              borderColor: "#f44336",
            },
          }}
        >
          {sidebarOpen && "Log Out"}
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", background: "#f4f6f8", minHeight: "100vh" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: green,
          boxShadow: 2,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleSidebarToggle}
            sx={{ mr: 2 }}
          >
            {sidebarOpen ? <ChevronLeftIcon /> : <MenuIcon />}
          </IconButton>
          <Typography variant="h6" noWrap>
            NutriBite Kitchen Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        open={sidebarOpen}
        sx={{
          width: sidebarOpen ? drawerWidth : collapsedWidth,
          flexShrink: 0,
          whiteSpace: "nowrap",
          boxSizing: "border-box",
          overflowX: "hidden",
          background: "transparent",
          border: "none",
          boxShadow: "none",
          transition: "width 0.3s",
        }}
      >
        {drawer}
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${sidebarOpen ? drawerWidth : collapsedWidth}px)` },
          minHeight: "100vh",
          backgroundColor: "#f9f9f9",
          transition: "width 0.3s",
        }}
      >
        <Toolbar />
        {renderContent()}
      </Box>

      {/* Log Out Confirmation Modal */}
      <Dialog open={logoutOpen} onClose={() => setLogoutOpen(false)}>
        <DialogTitle>Confirm Log Out</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to log out?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLogoutOpen(false)} sx={{ color: green }}>
            Cancel
          </Button>
          <Button onClick={handleLogout} color="error" variant="contained">
            Log Out
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default KitchenDashboard;