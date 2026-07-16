const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const pool = require("./config/db");
const createTables = require("./models/createTables");
const authRoutes = require("./Routes/auth.routes");
const profileRoutes = require("./Routes/profile.routes");
const menuRoutes = require("./Routes/menu.routes");
const mealRoutes = require("./Routes/meals.routes");
const offerRoutes = require("./Routes/offer.routes");
const kitchenRoutes = require("./Routes/kitchen.routes");
const cartRoutes = require("./Routes/cartRoutes");
const checkoutRoutes = require("./Routes/checkoutRoutes");
const userRoutes = require("./Routes/user.routes");
const deliveryRoutes = require("./Routes/delivery.Routes");
const superAdminRoutes = require("./Routes/superAdmin.routes");






const app = express();
app.use(cors());
app.use(express.json());

//  Automatically create 'uploads/' folder on startup
const uploadsPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
  console.log(" Created 'uploads/' folder at", uploadsPath);
} else {
  console.log(" 'uploads/' folder already exists");
}

//  Serve static images from /uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Inject db pool into every request
app.use((req, res, next) => {
  req.db = pool;
  next();
});

// Routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("NutriBite API is running ");
});

app.use("/api/profile", profileRoutes);

app.use("/api/menus", menuRoutes);

app.use("/api/meals", mealRoutes);

app.use("/api/offers", offerRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/checkout", checkoutRoutes);

app.use("/api/users", userRoutes);

app.use("/api/kitchens", kitchenRoutes);

app.use("/api/deliveries", deliveryRoutes);

app.use("/api/superadmin", superAdminRoutes);


// Start server after creating tables
const PORT = process.env.PORT || 5000;
createTables()
  .then(() => {
    app.listen(PORT, () => {
      console.log(` Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(" Failed to initialize DB tables:", err.message);
    process.exit(1);
  });
