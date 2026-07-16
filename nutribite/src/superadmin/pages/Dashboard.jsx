import { useEffect, useState } from "react";
import axios from "axios";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/superadmin/analytics").then((res) => {
      setStats(res.data);
    });
  }, []);

  if (!stats) return <Typography sx={{ p: 4 }}>Loading...</Typography>;

  const items = [
    { title: "Total Users", value: stats.totalUsers },
    { title: "Total Kitchens", value: stats.totalKitchens },
    { title: "Total Meals", value: stats.totalMeals },
    { title: "Total Orders", value: stats.totalOrders },
    { title: "Total Deliveries", value: stats.totalDeliveries },
    { title: "New Users This Week", value: stats.newUsersThisWeek },
    { title: "Orders This Month", value: stats.ordersThisMonth },
  ];

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" color="green" gutterBottom>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {items.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.title}>
            <Card sx={{ borderLeft: "5px solid #2e7d32", backgroundColor: "#e8f5e9" }}>
              <CardContent>
                <Typography variant="subtitle2" color="text.secondary">
                  {item.title}
                </Typography>
                <Typography variant="h5" fontWeight="bold">
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
