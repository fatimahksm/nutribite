import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Divider,
  Grid,
  TextField,
  Button,
  Pagination,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const API_BASE_URL = "http://localhost:5000";

const BusinessCartAnalytics = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortDesc, setSortDesc] = useState(true);
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const token = localStorage.getItem("token");
  const kitchen = JSON.parse(localStorage.getItem("user") || "{}");
  const kitchenId = kitchen?.id;

  const fetchOrderHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/cart/business/${kitchenId}/analytics`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory(res.data.history || []);
    } catch (err) {
      console.error("Failed to fetch business order history:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderHistory();
  }, []);

  const filteredHistory = history
    .filter((item) => {
      const keyword = searchTerm.toLowerCase();
      const name = item.meal_name || item.offer_title || "";
      const user = item.user_username || "";
      
      const matchSearch =
        name.toLowerCase().includes(keyword) || user.toLowerCase().includes(keyword);
     
      return matchSearch ;
    })
    .sort((a, b) => {
      const dateA = new Date(a.created_at);
      const dateB = new Date(b.created_at);
      return sortDesc ? dateB - dateA : dateA - dateB;
    });

  const totalOrders = [...new Set(filteredHistory.map((item) => item.order_id))].length;

  const totalRevenue = filteredHistory.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0
  );

  const itemCounts = {};
  filteredHistory.forEach((item) => {
    const key = item.meal_id ? item.meal_name : item.offer_title;
    itemCounts[key] = (itemCounts[key] || 0) + item.quantity;
  });

  const topItems = Object.entries(itemCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const tableData = filteredHistory.map((item) => [
      item.meal_name || item.offer_title,
      item.quantity,
      item.price,
      item.user_username,
      new Date(item.created_at).toLocaleString(),
    ]);
    autoTable(doc, {
      head: [["Item", "Quantity", "Price", "User", "Date"]],
      body: tableData,
    });
    doc.save("order-history.pdf");
  };

  const handleExportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredHistory.map((item) => ({
        Item: item.meal_name || item.offer_title,
        Quantity: item.quantity,
        Price: item.price,
        User: item.user_username,
        Date: new Date(item.created_at).toLocaleString(),
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "OrderHistory");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "order-history.xlsx");
  };

  // Pagination logic
  const paginatedHistory = filteredHistory.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box maxWidth={1000} mx="auto" mt={4}>
        <Typography variant="h5" gutterBottom sx={{ color: "#00B96F" }}>
          Kitchen Order Analytics
        </Typography>

        {loading ? (
          <Typography>Loading...</Typography>
        ) : history.length === 0 ? (
          <Typography>No orders found for this kitchen.</Typography>
        ) : (
          <>
            {/* FILTERS */}
            <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
              <TextField
                label="Search by item or user"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              
              <Button
                variant="outlined"
                onClick={() => setSortDesc(!sortDesc)}
                sx={{ color: "#00B96F", borderColor: "#00B96F" }}
              >
                Sort: {sortDesc ? "Newest First" : "Oldest First"}
              </Button>
              <Button variant="contained" onClick={handleExportPDF} sx={{ backgroundColor: "#00B96F" }}>
                Export PDF
              </Button>
              <Button variant="contained" onClick={handleExportExcel} sx={{ backgroundColor: "#00B96F" }}>
                Export Excel
              </Button>
            </Box>

            {/* ANALYTICS */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6">Total Orders</Typography>
                    <Typography variant="h4">{totalOrders}</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6">Total Revenue</Typography>
                    <Typography variant="h4">${totalRevenue.toFixed(2)}</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6">Top Items</Typography>
                    {topItems.map(([name, qty], idx) => (
                      <Typography key={idx}>
                        {name}: {qty} sold
                      </Typography>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* ORDER LIST */}
            <Typography variant="h6" sx={{ mb: 1 }}>
              Order History
            </Typography>
            {paginatedHistory.map((item) => {
              const isMeal = !!item.meal_id;
              const name = isMeal ? item.meal_name : item.offer_title;
              const price = parseFloat(item.price) || 0;
              const image = isMeal ? item.meal_image : item.offer_image;

              return (
                <Card key={item.order_item_id} sx={{ mb: 2 }}>
                  <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <img
                      src={`${API_BASE_URL}${image}`}
                      alt={name}
                      onError={(e) => (e.currentTarget.src = "/fallback.jpg")}
                      style={{ width: 80, height: 60, objectFit: "cover", borderRadius: 8 }}
                    />
                    <Box flexGrow={1}>
                      <Typography variant="h6">{name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Quantity: {item.quantity}
                      </Typography>
                      <Typography variant="body2">
                        Total: ${(item.quantity * price).toFixed(2)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" mt={1}>
                        User: {item.user_username} ({item.user_email})
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Ordered on: {new Date(item.created_at).toLocaleString()}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              );
            })}

            {/* Pagination */}
            <Box display="flex" justifyContent="center" mt={2}>
              <Pagination
                count={Math.ceil(filteredHistory.length / itemsPerPage)}
                page={page}
                onChange={(e, value) => setPage(value)}
                color="#00B96F"
              />
            </Box>

            <Divider sx={{ my: 2 }} />
          </>
        )}
      </Box>
    </LocalizationProvider>
  );
};

export default BusinessCartAnalytics;
