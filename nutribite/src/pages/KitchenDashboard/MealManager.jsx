import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Input,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { Add, Delete, Edit, Close } from "@mui/icons-material";

const API_BASE_URL = "http://localhost:5000";
const GREEN = "#00B96F";

const MealManager = () => {
  const [meals, setMeals] = useState([]);
  const [menus, setMenus] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    calories: "",
    diet_type: "",
    available: true,
    image: null,
    menu_id: "",
  });
  const [imagePreview, setImagePreview] = useState(null);

  const token = localStorage.getItem("token");
  const kitchen = JSON.parse(localStorage.getItem("user"));
  const kitchenId = kitchen?.id;

  const fetchMeals = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/meals/kitchen/${kitchenId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMeals(res.data.meals || []);
    } catch (err) {
      console.error("Failed to fetch meals:", err);
    }
  };

  const fetchMenus = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/menus/kitchen/${kitchenId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMenus(res.data.menus || []);
    } catch (err) {
      console.error("Failed to fetch menus:", err);
    }
  };

  useEffect(() => {
    fetchMeals();
    fetchMenus();
  }, []);

  const handleOpen = (meal = null) => {
    if (meal) {
      setEditId(meal.id);
      setForm({
        name: meal.name,
        description: meal.description,
        price: meal.price,
        calories: meal.calories,
        diet_type: meal.diet_type,
        available: meal.available,
        image: null,
        menu_id: meal.menu_id,
      });
      setImagePreview(`${API_BASE_URL}${meal.image_url}`);
    } else {
      setEditId(null);
      setForm({
        name: "",
        description: "",
        price: "",
        calories: "",
        diet_type: "",
        available: true,
        image: null,
        menu_id: "",
      });
      setImagePreview(null);
    }
    setOpen(true);
  };

  const handleClose = () => {
    setEditId(null);
    setForm({
      name: "",
      description: "",
      price: "",
      calories: "",
      diet_type: "",
      available: true,
      image: null,
      menu_id: "",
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
    setForm({ ...form, image: null });
    setImagePreview(null);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("calories", form.calories);
    formData.append("diet_type", form.diet_type);
    formData.append("available", form.available);
    formData.append("menu_id", form.menu_id);
    formData.append("kitchen_id", kitchenId);
    if (form.image) formData.append("image", form.image);

    try {
      if (editId) {
        await axios.put(`${API_BASE_URL}/api/meals/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API_BASE_URL}/api/meals`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      fetchMeals();
      handleClose();
    } catch (err) {
      console.error("Failed to save meal:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this meal?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/meals/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchMeals();
    } catch (err) {
      console.error("Failed to delete meal:", err);
    }
  };

  return (
    <Box p={4}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight="bold">Manage Meals</Typography>
        <Button variant="contained" sx={{ backgroundColor: GREEN }} startIcon={<Add />} onClick={() => handleOpen()}>
          Add Meal
        </Button>
      </Box>

      <Grid container spacing={3}>
        {meals.map((meal) => (
          <Grid item xs={12} sm={6} md={4} key={meal.id}>
            <Card>
              <Box sx={{ height: 160, overflow: "hidden" }}>
                <img
                  src={`http://localhost:5000${meal.image_url}`}
                  alt={meal.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/300x180?text=No+Image";
                  }}
                />
              </Box>
              <CardContent>
                <Typography variant="h6" fontWeight="bold">
                  {meal.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {meal.description || "No description provided."}
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={1}>
                  {meal.calories} cal • ${meal.price}
                </Typography>
                <Box mt={2} display="flex" justifyContent="flex-end" gap={1}>
                  <IconButton onClick={() => handleOpen(meal)}>
                    <Edit sx={{ color: GREEN }} />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(meal.id)}>
                    <Delete color="error" />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{editId ? "Edit Meal" : "Add Meal"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField label="Meal Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} fullWidth />
          <TextField label="Description" multiline rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} fullWidth />
          <TextField label="Price ($)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} fullWidth />
          <TextField label="Calories" type="number" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} fullWidth />
          <TextField label="Diet Type" value={form.diet_type} onChange={(e) => setForm({ ...form, diet_type: e.target.value })} fullWidth />
          <TextField select label="Select Menu" value={form.menu_id} onChange={(e) => setForm({ ...form, menu_id: e.target.value })} fullWidth>
            <MenuItem value="">-- Select Menu --</MenuItem>
            {menus.map((menu) => (
              <MenuItem key={menu.id} value={menu.id}>
                {menu.title}
              </MenuItem>
            ))}
          </TextField>

          <Box>
            <Input type="file" onChange={handleImageChange} />
            {imagePreview && (
              <Box mt={2} position="relative">
                <IconButton
                  size="small"
                  onClick={handleImageRemove}
                  sx={{ position: "absolute", top: 8, right: 8, backgroundColor: "white", zIndex: 2 }}
                >
                  <Close fontSize="small" />
                </IconButton>
                <Box
                  component="img"
                  src={imagePreview}
                  alt="Preview"
                  sx={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 2 }}
                />
              </Box>
            )}
          </Box>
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

export default MealManager;
