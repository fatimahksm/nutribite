import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  IconButton,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Logout as LogoutIcon,
  ChevronLeft as ChevronLeftIcon,
} from "@mui/icons-material";

const links = [
  { name: "Dashboard", path: "" },
  { name: "Users", path: "users" },
  { name: "Kitchens", path: "kitchens" },
  { name: "Meals", path: "meals" },
  { name: "Offers", path: "offers" },
  { name: "Orders", path: "orders" },
  { name: "Deliveries", path: "deliveries" },
  { name: "Analytics", path: "analytics" },
];

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("superadminToken");
    navigate("/");
  };

  return (
    <>
      <Box sx={{ display: "flex", height: "100vh", bgcolor: "background.default" }}>
        <Box
          sx={{
            width: open ? 240 : 70,
            bgcolor: "#1b5e20",
            color: "white",
            transition: "width 0.3s",
            overflowX: "hidden",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: open ? "space-between" : "center",
              p: 2,
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {open && (
              <Typography variant="h6" fontWeight="bold">
                Admin Panel
              </Typography>
            )}
            <IconButton onClick={() => setOpen(!open)} sx={{ color: "white" }}>
              {open ? <ChevronLeftIcon /> : <MenuIcon />}
            </IconButton>
          </Box>

          {/* Links */}
          <List>
            {links.map((link) => (
              <ListItem key={link.name} disablePadding sx={{ display: "block" }}>
                <NavLink
                  to={`/superadmin/${link.path}`}
                  end={link.path === ""}
                  style={{ textDecoration: "none", color: "white" }}
                >
                  {({ isActive }) => (
                    <ListItemButton
                      sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                        bgcolor: isActive ? "#2e7d32" : "transparent",
                        "&:hover": { bgcolor: "#388e3c" },
                      }}
                    >
                      <ListItemText
                        primary={link.name}
                        sx={{
                          opacity: open ? 1 : 0,
                          transition: "opacity 0.3s",
                        }}
                      />
                    </ListItemButton>
                  )}
                </NavLink>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2, bgcolor: "rgba(255,255,255,0.1)" }} />

          {/* Logout Button */}
          <Box
            sx={{
              mt: "auto",
              p: 2,
              display: "flex",
              justifyContent: open ? "space-between" : "center",
              alignItems: "center",
            }}
          >
            {open && <Typography>Logout</Typography>}
            <IconButton onClick={() => setOpenModal(true)} sx={{ color: "white" }}>
              <LogoutIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* Logout Confirmation Modal */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)}>
        <DialogTitle>Confirm Logout</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to logout?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenModal(false)} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleLogout} color="error" variant="contained">
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Sidebar;
