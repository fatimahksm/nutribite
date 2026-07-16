import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  MenuItem,
  Snackbar,
  Alert as MuiAlert,
} from "@mui/material";
import { green } from "@mui/material/colors";

const LEBANESE_CITIES = [
  "Beirut", "Tripoli", "Sidon", "Tyre", "Zahle",
  "Byblos", "Baalbek", "Jounieh", "Nabatieh", "Aley",
  "Batroun", "Bint Jbeil", "Chouf", "Hermel", "Jezzine",
  "Koura", "Marjeyoun", "Metn", "Rachaya", "Zgharta"
];

const DriverRegister = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    city: ""
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const navigate = useNavigate();

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/driver/register", form);
      showSnackbar("Driver registered successfully!", "success");
      setTimeout(() => navigate("/driver-login"), 1500);
    } catch (err) {
      showSnackbar(err.response?.data?.error || "Registration failed", "error");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <Paper elevation={3} sx={{ p: 4, width: "100%" }}>
        <Typography
          variant="h5"
          align="center"
          sx={{ color: green[700], fontWeight: "bold", mb: 2 }}
        >
          Register as a Delivery Driver
        </Typography>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            select
            label="Select City"
            name="city"
            value={form.city}
            onChange={handleChange}
            required
            fullWidth
          >
            {LEBANESE_CITIES.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </TextField>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: green[600],
              "&:hover": { backgroundColor: green[700] },
            }}
          >
            Register
          </Button>
        </Box>
      </Paper>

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

export default DriverRegister;
