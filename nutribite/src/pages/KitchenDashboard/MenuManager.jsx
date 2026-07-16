import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  Typography,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Grid,
  Stack
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const MenuManager = () => {
  const [menus, setMenus] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingMenu, setEditingMenu] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const token = localStorage.getItem("token");
  const kitchen = JSON.parse(localStorage.getItem("user"));
  const kitchenId = kitchen?.id;

  const fetchMenus = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/menus/${kitchenId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMenus(res.data.menus || []);
    } catch (err) {
      console.error("Failed to load menus:", err);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  const handleOpen = (menu = null) => {
    if (menu) {
      setEditingMenu(menu);
      setTitle(menu.title);
      setDescription(menu.description || "");
    } else {
      setEditingMenu(null);
      setTitle("");
      setDescription("");
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async () => {
    try {
      if (editingMenu) {
        await axios.put(`http://localhost:5000/api/menus/${editingMenu.id}`,
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          `http://localhost:5000/api/menus`,
          { title, description, kitchen_id: kitchenId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      handleClose();
      fetchMenus();
    } catch (err) {
      console.error("Menu save failed:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this menu?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/menus/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchMenus();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <Box p={4}>
      <Typography variant="h4" mb={3} color="primary.main">
        Menu Management
      </Typography>

      <Button variant="contained" color="success" onClick={() => handleOpen()}>
        + Add New Menu
      </Button>

      <Grid container spacing={3} mt={2}>
        {menus.map((menu) => (
          <Grid item xs={12} md={6} lg={4} key={menu.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" color="text.primary">
                  {menu.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {menu.description || "No description."}
                </Typography>
              </CardContent>
              <CardActions>
                <IconButton color="primary" onClick={() => handleOpen(menu)}>
                  <EditIcon />
                </IconButton>
                <IconButton color="error" onClick={() => handleDelete(menu.id)}>
                  <DeleteIcon />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editingMenu ? "Edit Menu" : "Create Menu"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Title"
              fullWidth
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" color="success">
            {editingMenu ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MenuManager;
