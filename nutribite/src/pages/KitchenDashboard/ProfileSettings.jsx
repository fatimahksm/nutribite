import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Avatar,
  Snackbar,
  Alert,
  IconButton,
} from "@mui/material";
import { Close } from "@mui/icons-material";

const API_BASE_URL = "http://localhost:5000";
const GREEN = "#00B96F";

const ProfileSettings = () => {
  const [profile, setProfile] = useState({});
  const [logoFile, setLogoFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "success" });
  const [open, setOpen] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user?.id) {
      axios
        .get(`${API_BASE_URL}/api/kitchens/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setProfile(res.data.kitchen))
        .catch((err) => console.error("Failed to fetch profile", err));
    }
  }, [user?.id]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];
    if (type === "logo") setLogoFile(file);
    if (type === "banner") setBannerFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    for (const key in profile) {
      formData.append(key, profile[key]);
    }

    if (logoFile) formData.append("logo", logoFile);
    if (bannerFile) formData.append("banner", bannerFile);

    try {
      await axios.put(`${API_BASE_URL}/api/kitchens/${user.id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setMessage({ text: "Profile updated successfully!", type: "success" });
    } catch (err) {
      console.error("Profile update failed", err);
      setMessage({ text: "Failed to update profile", type: "error" });
    } finally {
      setOpen(true);
    }
  };

  const removeImagePreview = (type) => {
    if (type === "logo") {
      setLogoFile(null);
      setProfile({ ...profile, logo_url: "" });
    }
    if (type === "banner") {
      setBannerFile(null);
      setProfile({ ...profile, banner_url: "" });
    }
  };

  return (
    <Paper elevation={4} sx={{ p: 4, maxWidth: 700, mx: "auto", mt: 5 }}>
      <Box mb={3}>
        <Typography variant="h5" fontWeight="bold" sx={{ color: GREEN }}>
          Kitchen Profile
        </Typography>
      </Box>

      {/* Logo */}
      {profile.logo_url && (
        <Box mb={2} position="relative" width={80}>
          <Avatar
            src={`${API_BASE_URL}${profile.logo_url}`}
            alt="Logo"
            sx={{ width: 60, height: 60 }}
          />
          <IconButton
            onClick={() => removeImagePreview("logo")}
            sx={{ position: "absolute", top: -8, right: -8, backgroundColor: "white", color: GREEN }}
          >
            <Close fontSize="small" />
          </IconButton>
        </Box>
      )}
      <Button
        component="label"
        variant="outlined"
        sx={{
          mb: 2,
          color: GREEN,
          borderColor: GREEN,
          "&:hover": {
            borderColor: GREEN,
            backgroundColor: "rgba(0, 185, 111, 0.1)",
          },
        }}
      >
        Upload Logo
        <input type="file" hidden accept="image/*" onChange={(e) => handleImageChange(e, "logo")} />
      </Button>

      {/* Banner */}
      {profile.banner_url && (
        <Box mb={2} position="relative">
          <img
            src={`${API_BASE_URL}${profile.banner_url}`}
            alt="Banner"
            style={{ width: "100%", maxHeight: 160, objectFit: "cover", borderRadius: 8 }}
          />
          <IconButton
            onClick={() => removeImagePreview("banner")}
            sx={{ position: "absolute", top: 8, right: 8, backgroundColor: "white", color: GREEN }}
          >
            <Close fontSize="small" />
          </IconButton>
        </Box>
      )}
      <Button
        component="label"
        variant="outlined"
        sx={{
          mb: 2,
          color: GREEN,
          borderColor: GREEN,
          "&:hover": {
            borderColor: GREEN,
            backgroundColor: "rgba(0, 185, 111, 0.1)",
          },
        }}
      >
        Upload Banner
        <input type="file" hidden accept="image/*" onChange={(e) => handleImageChange(e, "banner")} />
      </Button>

      <form onSubmit={handleSubmit}>
        <TextField
          name="kitchen_name"
          label="Kitchen Name"
          value={profile.kitchen_name || ""}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />
        <TextField
          name="owner_name"
          label="Owner Name"
          value={profile.owner_name || ""}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />
        <TextField
          name="email"
          label="Email"
          value={profile.email || ""}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />
        <TextField
          name="location"
          label="Location"
          value={profile.location || ""}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />
        <TextField
          name="description"
          label="Description"
          value={profile.description || ""}
          onChange={handleChange}
          fullWidth
          margin="normal"
          multiline
          rows={3}
        />

        <Box mt={3}>
          <Button type="submit" variant="contained" sx={{ backgroundColor: GREEN }}>
            Save Changes
          </Button>
        </Box>
      </form>

      <Snackbar open={open} autoHideDuration={4000} onClose={() => setOpen(false)}>
        <Alert severity={message.type} onClose={() => setOpen(false)}>
          {message.text}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default ProfileSettings;
