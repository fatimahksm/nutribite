import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
} from "@mui/material";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage(""); // reset on submit
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
        role: "superadmin",
      });

      localStorage.setItem("superadminToken", res.data.token);
      navigate("/superadmin");
    } catch (err) {
      console.error(err);
      setErrorMessage("Login failed. Please check your credentials.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#e8f5e9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ padding: 4, borderRadius: 2 }}>
          <Typography
            variant="h5"
            color="success.main"
            fontWeight="bold"
            align="center"
            gutterBottom
          >
            Super Admin Login
          </Typography>
          <form onSubmit={handleLogin}>
            <TextField
              label="Email"
              type="email"
              variant="outlined"
              fullWidth
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 3 }}
            />
            <TextField
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 3 }}
            />

            {errorMessage && (
              <Typography
                sx={{ color: "error.main", mb: 2 }}
                align="center"
              >
                {errorMessage}
              </Typography>
            )}

            <Button
              type="submit"
              variant="contained"
              color="success"
              fullWidth
              size="large"
            >
              Login
            </Button>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;
