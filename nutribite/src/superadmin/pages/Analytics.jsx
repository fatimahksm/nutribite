import { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  Box, Typography, Grid, Paper, Button
} from "@mui/material";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart, CategoryScale, LinearScale, BarElement,
  ArcElement, PointElement, LineElement, Tooltip, Legend
} from "chart.js";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

Chart.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Tooltip, Legend);

const Analytics = () => {
  const [data, setData] = useState(null);
  const [range, setRange] = useState("all"); // all, week, month
  const exportRef = useRef();

  useEffect(() => {
    const fetchData = () => {
      axios
        .get(`http://localhost:5000/api/superadmin/analytics?range=${range}`)
        .then(res => setData(res.data))
        .catch(err => console.error(err));
    };

    fetchData();

    const interval = setInterval(fetchData, 30000); // every 30 seconds
    return () => clearInterval(interval);
  }, [range]);

  const exportPDF = async () => {
    const canvas = await html2canvas(exportRef.current);
    const pdf = new jsPDF();
    const imgData = canvas.toDataURL("image/png");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("analytics.pdf");
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet([data]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Analytics");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const fileData = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(fileData, "analytics.xlsx");
  };

  if (!data) return <Typography sx={{ p: 4 }}>Loading analytics...</Typography>;

  const barData = {
    labels: ["Users", "Kitchens", "Drivers", "Meals", "Offers", "Orders"],
    datasets: [{
      label: "Total Count",
      data: [
        data.totalUsers,
        data.totalKitchens,
        data.totalDrivers,
        data.totalMeals,
        data.totalOffers,
        data.totalOrders
      ],
      backgroundColor: "#66bb6a"
    }]
  };

  const doughnutData = {
    labels: ["Users", "Kitchens", "Drivers"],
    datasets: [{
      data: [
        data.totalUsers,
        data.totalKitchens,
        data.totalDrivers
      ],
      backgroundColor: ["#81c784", "#4db6ac", "#ba68c8"]
    }]
  };

  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [{
      label: "New Users",
      data: [3, 6, 4, data.newUsersThisWeek],
      fill: false,
      borderColor: "#388e3c",
      tension: 0.3
    }]
  };

  return (
    <Box sx={{ p: 4 }} ref={exportRef}>
      <Typography variant="h5" fontWeight="bold" color="green" gutterBottom>
        Platform Analytics
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Filter by Time:
        </Typography>
        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            outline: "none",
          }}
        >
          <option value="all">All Time</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </Box>

      <Grid container spacing={2} sx={{ mb: 4 }}>
        {Object.entries(data).map(([key, value]) => (
          <Grid item xs={12} sm={6} md={4} key={key}>
            <Paper sx={{ p: 2, bgcolor: "#e8f5e9" }}>
              <Typography fontWeight="bold">{formatKey(key)}</Typography>
              <Typography variant="h5">{value}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>Users / Kitchens / Orders</Typography>
            <Bar data={barData} />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>User vs Kitchen vs Driver</Typography>
            <Doughnut data={doughnutData} />
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>New Users Over Time</Typography>
            <Line data={lineData} />
          </Paper>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Button variant="contained" color="success" sx={{ mr: 2 }} onClick={exportPDF}>
          Export to PDF
        </Button>
        <Button variant="outlined" color="success" onClick={exportExcel}>
          Export to Excel
        </Button>
      </Box>
    </Box>
  );
};

function formatKey(key) {
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
}

export default Analytics;
