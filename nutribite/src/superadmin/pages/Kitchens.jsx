import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const Kitchens = () => {
  const [kitchens, setKitchens] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/superadmin/kitchens")
      .then((res) => setKitchens(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/superadmin/kitchens/${id}`);
      setKitchens((prev) => prev.filter((k) => k.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom color="green">
        All Kitchens
      </Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e8f5e9" }}>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Owner</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {kitchens.map((kitchen) => (
              <TableRow key={kitchen.id}>
                <TableCell>{kitchen.id}</TableCell>
                <TableCell>{kitchen.kitchenName}</TableCell>
                <TableCell>{kitchen.ownerName}</TableCell>
                <TableCell>{kitchen.email}</TableCell>
                <TableCell>{kitchen.role}</TableCell>
                <TableCell>
                  <IconButton
                    color="error"
                    onClick={() => handleDelete(kitchen.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Kitchens;
