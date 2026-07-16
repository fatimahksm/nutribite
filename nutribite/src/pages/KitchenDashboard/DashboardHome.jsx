import React, { useEffect, useState } from "react";
import { Grid, Paper, Typography, Box, ButtonBase } from "@mui/material";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const DashboardHome = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const kitchen = JSON.parse(localStorage.getItem("user")); // 👈 assumes kitchen is stored as 'user'
  const kitchenId = kitchen?.id;

  const [stats, setStats] = useState({
    menus: 0,
    meals: 0,
    offers: 0,
    cartItems: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/kitchens/${kitchenId}/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching kitchen stats:", err);
      }
    };

    if (kitchenId && token) {
      fetchStats();
    }
  }, [kitchenId, token]);

  const cards = [
    {
      title: "Total Menus",
      count: stats.menus || 0,
      icon: <RestaurantIcon fontSize="large" color="primary" />,
      onClick: () => navigate("/kitchen-home/menus"),
    },
    {
      title: "Total Meals",
      count: stats.meals || 0,
      icon: <FastfoodIcon fontSize="large" color="secondary" />,
      onClick: () => navigate("/kitchen-home/meals"),
    },
    {
      title: "Total Offers",
      count: stats.offers || 0,
      icon: <LocalOfferIcon fontSize="large" style={{ color: "#ff9800" }} />,
      onClick: () => navigate("/kitchen-home/offers"),
    },
    {
      title: "In Cart",
      count: stats.cartItems || 0,
      icon: <ShoppingCartIcon fontSize="large" style={{ color: "#4caf50" }} />,
      onClick: () => navigate("/kitchen-home/cartkitchen"),
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ color: "#2e7d32", fontWeight: 600 }}>
        Kitchen Dashboard
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <ButtonBase
              onClick={card.onClick}
              sx={{ width: "100%", borderRadius: 3, display: "block" }}
              focusRipple
            >
              <Paper
                elevation={4}
                sx={{
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  borderRadius: 3,
                  transition: "box-shadow 0.2s",
                  "&:hover": { boxShadow: 8 },
                }}
              >
                {card.icon}
                <Typography variant="h6" sx={{ mt: 2, fontWeight: 500 }}>
                  {card.title}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: "bold", color: "#4caf50" }}>
                  {card.count}
                </Typography>
              </Paper>
            </ButtonBase>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default DashboardHome;
