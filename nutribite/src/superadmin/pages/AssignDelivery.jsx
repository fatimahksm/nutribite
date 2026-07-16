import { useEffect, useState } from "react";
import {
  Box, Button, Container, MenuItem, Paper,
  TextField, Typography, Grid, Alert
} from "@mui/material";
import axios from "axios";

const AssignDelivery = () => {
  const [orders, setOrders] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [formData, setFormData] = useState({
    order_id: "",
    driver_id: "",
    address: "",
    phone: "",
    instructions: "",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/superadmin/orders")
      .then(res => {
        console.log("Orders →", res.data);
        setOrders(res.data);
      })
      .catch(err => {
        console.error("Failed to load orders", err);
        setError("Failed to load orders.");
      });

    axios.get("http://localhost:5000/api/superadmin/deliveries/drivers")
      .then(res => {
        console.log("Drivers →", res.data.drivers);
        setDrivers(res.data.drivers);
      })
      .catch(err => {
        console.error("Failed to load drivers", err);
        setError("Failed to load drivers.");
      });
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/superadmin/deliveries/assign", formData);
      setSuccess("Delivery assigned successfully.");
      setFormData({
        order_id: "",
        driver_id: "",
        address: "",
        phone: "",
        instructions: "",
      });
      setError("");
    } catch (err) {
      console.error("Assignment failed", err);
      setError("Failed to assign delivery.");
      setSuccess("");
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" fontWeight="bold" mb={2}>Assign Delivery</Typography>

        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                select fullWidth required
                label="Order"
                name="order_id"
                value={formData.order_id}
                onChange={handleChange}
              >
                <MenuItem value="" disabled>Select an Order</MenuItem>
                {orders.length === 0 && (
                  <MenuItem disabled>No orders found</MenuItem>
                )}
                {orders.map(order => (
                  <MenuItem key={order.id} value={order.id}>
                    #{order.id} - ${order.total_price}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select fullWidth required
                label="Driver"
                name="driver_id"
                value={formData.driver_id}
                onChange={handleChange}
              >
                <MenuItem value="" disabled>Select a Driver</MenuItem>
                {drivers.length === 0 && (
                  <MenuItem disabled>No drivers found</MenuItem>
                )}
                {drivers.map(driver => (
                  <MenuItem key={driver.id} value={driver.id}>
                    {driver.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Instructions"
                name="instructions"
                value={formData.instructions}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
          </Grid>

          <Button type="submit" variant="contained" color="success" sx={{ mt: 3 }}>
            Assign Delivery
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default AssignDelivery;
