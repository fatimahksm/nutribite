import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Snackbar,
  Alert as MuiAlert,
  Link,
} from "@mui/material";
import { green } from "@mui/material/colors";

const DriverLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "error" });

  const navigate = useNavigate();

  const showSnackbar = (message, severity = "error") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/driver/login", {
        email,
        password
      });

      localStorage.setItem("driverToken", res.data.token);
      localStorage.setItem("driverId", res.data.driver.id);
      localStorage.setItem("driverCity", res.data.driver.city || "Saida");
      navigate("/driver-dashboard");
    } catch (err) {
      showSnackbar(err.response?.data?.error || "Login failed", "error");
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
          Driver Login
        </Typography>
        <Box
          component="form"
          onSubmit={handleLogin}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ backgroundColor: green[600], '&:hover': { backgroundColor: green[700] } }}
          >
            Login
          </Button>

          <Typography align="center" sx={{ mt: 1 }}>
            Don't have an account?{" "}
            <Link component={RouterLink} to="/driver-register" sx={{ color: green[700], fontWeight: 500 }}>
              Register
            </Link>
          </Typography>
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

export default DriverLogin;
