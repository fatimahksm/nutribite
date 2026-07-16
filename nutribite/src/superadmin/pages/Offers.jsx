import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  IconButton
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const Offers = () => {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/superadmin/offers")
      .then(res => setOffers(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/superadmin/offers/${id}`);
      setOffers(prev => prev.filter(offer => offer.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom color="green">
        All Offers
      </Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e8f5e9" }}>
              <TableCell>ID</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Discount</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Kitchen</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {offers.map(offer => (
              <TableRow key={offer.id}>
                <TableCell>{offer.id}</TableCell>
                <TableCell>{offer.title}</TableCell>
                <TableCell>{offer.discount}%</TableCell>
                <TableCell>${offer.price}</TableCell>
                <TableCell>{offer.kitchenName}</TableCell>
                <TableCell>
                  <IconButton color="error" onClick={() => handleDelete(offer.id)}>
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

export default Offers;
