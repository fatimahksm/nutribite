import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Button,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  Alert as MuiAlert,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const API_BASE_URL = "http://localhost:5000";
const GREEN = "#00B96F";

const LEBANESE_CITIES = [
  "Beirut", "Tripoli", "Sidon", "Tyre", "Zahle",
  "Byblos", "Baalbek", "Jounieh", "Nabatieh", "Aley",
  "Batroun", "Bint Jbeil", "Chouf", "Hermel", "Jezzine",
  "Koura", "Marjeyoun", "Metn", "Rachaya", "Zgharta"
];

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [instructions, setInstructions] = useState("");
  const [city, setCity] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchCart();
    if (user) {
      if (user.address) setAddress(user.address);
      if (user.phone) setPhone(user.phone);
      if (user.city) setCity(user.city);
    }
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/cart/${user?.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems(res.data.cart || []);
    } catch (err) {
      console.error("Failed to fetch cart:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/checkout/history/${user?.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrderHistory(res.data.history || []);
    } catch (err) {
      console.error("Failed to fetch order history:", err);
    }
  };

  const updateQuantity = async (id, newQty) => {
    if (newQty < 1) return;
    try {
      await axios.put(
        `${API_BASE_URL}/api/cart/${id}`,
        { quantity: newQty },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCart();
    } catch (err) {
      console.error("Failed to update quantity:", err);
    }
  };

  const removeItem = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/cart/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  const totalPrice = cartItems.reduce((sum, item) => {
    const rawPrice = item.meal_price || item.offer_price;
    const price = parseFloat(rawPrice) || 0;
    return sum + price * item.quantity;
  }, 0);

  const openHistoryModal = async () => {
    await fetchOrderHistory();
    setHistoryOpen(true);
  };

  const handleCheckout = async () => {
    try {
      await axios.post(
        `${API_BASE_URL}/api/checkout/${user?.id}`,
        {
          delivery: {
            address,
            phone,
            instructions,
            city,
          },
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCheckoutOpen(false);
      fetchCart();
      showSnackbar("Checkout complete!", "success");
    } catch (err) {
      console.error("Checkout failed:", err);
      showSnackbar("Checkout failed. Please try again.", "error");
    }
  };

  return (
    <Box maxWidth={1000} mx="auto" p={3}>
      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: GREEN }}>
        Your Cart
      </Typography>

      {loading ? (
        <Typography>Loading...</Typography>
      ) : cartItems.length === 0 ? (
        <Box>
          <Typography>No items in cart.</Typography>
          <Button variant="outlined" sx={{ color: GREEN, borderColor: GREEN, mt: 2 }} onClick={openHistoryModal}>
            View History
          </Button>
        </Box>
      ) : (
        <>
          {cartItems.map((item) => {
            const isMeal = !!item.meal_id;
            const name = isMeal ? item.meal_name : item.offer_title;
            const rawPrice = isMeal ? item.meal_price : item.offer_price;
            const price = parseFloat(rawPrice) || 0;
            const image = isMeal ? item.meal_image : item.offer_image;

            return (
              <Card key={item.id} sx={{ mb: 2, display: "flex", alignItems: "center", padding: 1.5 }}>
                <CardMedia
                  component="img"
                  image={`${API_BASE_URL}${image}`}
                  alt={name}
                  sx={{ width: 100, height: 100, borderRadius: 2, objectFit: "cover" }}
                />
                <CardContent sx={{ flex: 1, pl: 2 }}>
                  <Typography fontWeight="bold">{name}</Typography>
                  <Typography variant="body2">${price.toFixed(2)} x {item.quantity}</Typography>
                  <Box mt={1} display="flex" alignItems="center" gap={1}>
                    <Button variant="outlined" size="small" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} sx={{ minWidth: 36, px: 0, color: GREEN, borderColor: GREEN }}>−</Button>
                    <Typography>{item.quantity}</Typography>
                    <Button variant="outlined" size="small" onClick={() => updateQuantity(item.id, item.quantity + 1)} sx={{ minWidth: 36, px: 0, color: GREEN, borderColor: GREEN }}>+</Button>
                  </Box>
                </CardContent>
                <IconButton onClick={() => removeItem(item.id)} color="error">
                  <DeleteIcon />
                </IconButton>
              </Card>
            );
          })}

          <Divider sx={{ my: 2 }} />

          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6">Total: ${totalPrice.toFixed(2)}</Typography>
            <Box display="flex" gap={2}>
              <Button variant="outlined" sx={{ color: GREEN, borderColor: GREEN }} onClick={openHistoryModal}>
                View History
              </Button>
              <Button variant="contained" sx={{ backgroundColor: GREEN }} onClick={() => setCheckoutOpen(true)}>
                Checkout
              </Button>
            </Box>
          </Box>
        </>
      )}

      <Dialog open={historyOpen} onClose={() => setHistoryOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: "bold", color: GREEN }}>Order History</DialogTitle>
        <DialogContent dividers>
          {orderHistory.length === 0 ? (
            <Typography>No recent orders.</Typography>
          ) : (
            orderHistory.map((order, index) => (
              <Box key={index} mb={2} borderBottom={1} borderColor="#eee" pb={1}>
                <Typography fontWeight="bold">{order.meal_name || order.offer_title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Quantity: {order.quantity} • ${parseFloat(order.price).toFixed(2)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {new Date(order.created_at).toLocaleDateString()}
                </Typography>
              </Box>
            ))
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: "bold", color: GREEN }}>Delivery Info</DialogTitle>
        <DialogContent dividers sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="Address" value={address} onChange={(e) => setAddress(e.target.value)} fullWidth required />
          <TextField label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} fullWidth />
          <TextField label="Instructions" value={instructions} onChange={(e) => setInstructions(e.target.value)} fullWidth multiline rows={2} />
          <FormControl fullWidth>
            <InputLabel>City</InputLabel>
            <Select
              value={city}
              label="City"
              onChange={(e) => setCity(e.target.value)}
              required
            >
              {LEBANESE_CITIES.map((c) => (
                <MenuItem key={c} value={c}>{c}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCheckoutOpen(false)} sx={{ color: GREEN }}>Cancel</Button>
          <Button variant="contained" sx={{ backgroundColor: GREEN }} onClick={handleCheckout}>
            Confirm Order
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <MuiAlert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
};

export default Cart;
