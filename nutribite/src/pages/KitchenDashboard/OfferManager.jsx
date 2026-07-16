import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import { Add, Delete, Edit, Close } from "@mui/icons-material";

const GREEN = "#00B96F";
const API_BASE_URL = "http://localhost:5000";

const OfferManager = () => {
  const [offers, setOffers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    discount: "",
    price: "",
    image: null,
    image_url: "",
  });
  const [imagePreview, setImagePreview] = useState(null);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchOffers = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/offers/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOffers(res.data.offers);
    } catch (err) {
      console.error("Failed to load offers:", err);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const handleOpen = (offer = null) => {
    if (offer) {
      setEditId(offer.id);
      setForm({ ...offer, image: null });
      setImagePreview(`${API_BASE_URL}${offer.image_url}`);
    } else {
      setEditId(null);
      setForm({
        title: "",
        description: "",
        discount: "",
        price: "",
        image: null,
        image_url: "",
      });
      setImagePreview(null);
    }
    setOpen(true);
  };

  const handleClose = () => {
    setEditId(null);
    setForm({
      title: "",
      description: "",
      discount: "",
      price: "",
      image: null,
      image_url: "",
    });
    setImagePreview(null);
    setOpen(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleImageRemove = () => {
    setForm({ ...form, image: null, image_url: "" });
    setImagePreview(null);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("discount", form.discount);
    formData.append("price", form.price);
    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      if (editId) {
        await axios.put(`${API_BASE_URL}/api/offers/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API_BASE_URL}/api/offers`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      fetchOffers();
      handleClose();
    } catch (err) {
      console.error("Failed to submit offer:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this offer?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/offers/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchOffers();
    } catch (err) {
      console.error("Failed to delete offer:", err);
    }
  };

  return (
    <Box p={4}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight="bold">Manage Offers</Typography>
        <Button variant="contained" sx={{ backgroundColor: GREEN }} startIcon={<Add />} onClick={() => handleOpen()}>
          Add Offer
        </Button>
      </Box>

      <Grid container spacing={3}>
        {offers.map((offer) => (
          <Grid item xs={12} sm={6} md={4} key={offer.id}>
            <Card>
              <CardMedia
                component="img"
                height="160"
                image={`http://localhost:5000${offer.image_url}`}
                alt={offer.title}
              />
              <CardContent>
                <Typography variant="h6">{offer.title}</Typography>
                <Typography variant="body2" color="text.secondary">{offer.description}</Typography>
                <Typography variant="subtitle2" mt={1} color="success.main">
                  -{offer.discount}% • ${offer.price}
                </Typography>
                <Box mt={2} display="flex" justifyContent="flex-end" gap={1}>
                  <IconButton onClick={() => handleOpen(offer)}>
                    <Edit sx={{ color: GREEN }} />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(offer.id)}>
                    <Delete color="error" />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} fullWidth>
        <DialogTitle>{editId ? "Edit Offer" : "Add Offer"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            fullWidth
          />
          <TextField
            label="Description"
            multiline
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            fullWidth
          />
          <TextField
            label="Discount (%)"
            type="number"
            value={form.discount}
            onChange={(e) => setForm({ ...form, discount: e.target.value })}
            fullWidth
          />
          <TextField
            label="Price ($)"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            fullWidth
          />

<Button
  variant="outlined"
  component="label"
  sx={{
    color: GREEN,
    borderColor: GREEN,
    "&:hover": {
      borderColor: GREEN,
      backgroundColor: "rgba(0, 185, 111, 0.1)",
    },
  }}
>
  Upload Image
  <input hidden type="file" accept="image/*" onChange={handleImageChange} />
</Button>


          {imagePreview && (
            <Box mt={2} position="relative">
              <IconButton
                size="small"
                onClick={handleImageRemove}
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  backgroundColor: "white",
                  zIndex: 2,
                }}
              >
                <Close fontSize="small" />
              </IconButton>
              <Box
                component="img"
                src={imagePreview}
                alt="Preview"
                sx={{
                  width: "100%",
                  height: 200,
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} sx={{ color: GREEN }}>Cancel</Button>
          <Button variant="contained" sx={{ backgroundColor: GREEN }} onClick={handleSubmit}>
            {editId ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OfferManager;
