import axios from "axios";
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  Snackbar,
  Alert as MuiAlert
} from "@mui/material";
import { green } from "@mui/material/colors";

const DriverDashboard = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const token = localStorage.getItem("driverToken");
  const driverId = localStorage.getItem("driverId");

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const loadDeliveries = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/deliveries/available?driver_id=${driverId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setDeliveries(res.data);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load deliveries", "error");
    }
  };

  const handleAccept = async (deliveryId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/deliveries/accept/${deliveryId}`,
        { driver_id: driverId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      showSnackbar("Delivery accepted", "success");
      loadDeliveries(); // Refresh the list after accepting
    } catch (err) {
      console.error(err);
      showSnackbar("Could not accept delivery", "error");
    }
  };

  useEffect(() => {
    loadDeliveries();
  }, []);

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ color: green[700], fontWeight: "bold", mb: 4 }}>
        Available Deliveries
      </Typography>

      {deliveries.length === 0 ? (
        <Typography>No pending deliveries available.</Typography>
      ) : (
        <Grid container spacing={3}>
          {deliveries.map((d) => (
            <Grid item xs={12} md={6} lg={4} key={d.id}>
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="body1"><strong>Address:</strong> {d.address}</Typography>
                  <Typography variant="body1"><strong>Phone:</strong> {d.phone}</Typography>
                  <Typography variant="body1"><strong>User:</strong> {d.user_name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    <strong>City:</strong> {d.city}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    onClick={() => handleAccept(d.id)}
                    variant="contained"
                    sx={{
                      backgroundColor: green[600],
                      '&:hover': { backgroundColor: green[700] }
                    }}
                    fullWidth
                  >
                    Accept
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <MuiAlert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Container>
  );
};

export default DriverDashboard;
