
const pool = require("../config/db");

// ===== USERS =====
exports.getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        u.id,
        u.first_name AS "firstName",
        u.last_name AS "lastName",
        u.email,
        r.name AS role
      FROM users u
      JOIN roles r ON u.role_id = r.id
      ORDER BY u.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to get users" });
  }
};


exports.getUserById = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: "User not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to get user" });
  }
};




exports.deleteUser = async (req, res) => {
  try {
    await pool.query("DELETE FROM users WHERE id = $1", [req.params.id]);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete user" });
  }
};

// ===== KITCHENS =====
exports.getAllKitchens = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        k.id,
        k.kitchen_name AS "kitchenName",
        k.owner_name AS "ownerName",
        k.email,
        r.name AS role
      FROM kitchens k
      JOIN roles r ON k.role_id = r.id
      ORDER BY k.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to get kitchens" });
  }
};


exports.getKitchenById = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM kitchens WHERE id = $1", [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: "Kitchen not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to get kitchen" });
  }
};



exports.deleteKitchen = async (req, res) => {
  try {
    await pool.query("DELETE FROM kitchens WHERE id = $1", [req.params.id]);
    res.json({ message: "Kitchen deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete kitchen" });
  }
};

// ===== MEALS =====
exports.getAllMeals = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        m.id,
        m.name,
        m.price,
        k.kitchen_name AS "kitchenName"
      FROM meals m
      JOIN kitchens k ON m.kitchen_id = k.id
      ORDER BY m.id DESC
    `);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Failed to get meals:", err.message);
    res.status(500).json({ error: "Failed to get meals" });
  }
};

  
  exports.getMealById = async (req, res) => {
    const { id } = req.params;
    try {
      const result = await pool.query("SELECT * FROM meals WHERE id = $1", [id]);
      if (!result.rows.length) return res.status(404).json({ error: "Meal not found" });
      res.status(200).json(result.rows[0]);
    } catch (err) {
      console.error("Failed to get meal:", err.message);
      res.status(500).json({ error: "Failed to get meal" });
    }
  };
  
  

  exports.deleteMeal = async (req, res) => {
    const { id } = req.params;
    try {
      await pool.query("DELETE FROM meals WHERE id = $1", [id]);
      res.status(200).json({ message: "Meal deleted" });
    } catch (err) {
      console.error("Failed to delete meal:", err.message);
      res.status(500).json({ error: "Failed to delete meal" });
    }
  };
  
  // ===== OFFERS =====
  exports.getAllOffers = async (req, res) => {
    try {
      const result = await pool.query(`
        SELECT 
          o.id,
          o.title,
          o.discount,
          o.price,
          o.start_date,
          o.end_date,
          k.kitchen_name AS "kitchenName"
        FROM offers o
        JOIN kitchens k ON o.kitchen_id = k.id
        ORDER BY o.id DESC
      `);
      res.status(200).json(result.rows);
    } catch (err) {
      console.error("Failed to get offers:", err.message);
      res.status(500).json({ error: "Failed to get offers" });
    }
  };
  
  
  exports.getOfferById = async (req, res) => {
    const { id } = req.params;
    try {
      const result = await pool.query("SELECT * FROM offers WHERE id = $1", [id]);
      if (!result.rows.length) return res.status(404).json({ error: "Offer not found" });
      res.status(200).json(result.rows[0]);
    } catch (err) {
      console.error("Failed to get offer:", err.message);
      res.status(500).json({ error: "Failed to get offer" });
    }
  };

  

  exports.deleteOffer = async (req, res) => {
    const { id } = req.params;
    try {
      await pool.query("DELETE FROM offers WHERE id = $1", [id]);
      res.status(200).json({ message: "Offer deleted" });
    } catch (err) {
      console.error("Failed to delete offer:", err.message);
      res.status(500).json({ error: "Failed to delete offer" });
    }
  };

  // ===== ORDERS =====
// Get all orders
exports.getAllOrders = async (req, res) => {
    try {
      const result = await pool.query(`
        SELECT o.*, u.username AS user_name
        FROM orders o
        JOIN users u ON o.user_id = u.id
        ORDER BY o.created_at DESC
      `);
      res.status(200).json(result.rows);
    } catch (err) {
      console.error("Failed to get orders:", err.message);
      res.status(500).json({ error: "Failed to get orders" });
    }
  };
  
  // Get order by ID
  exports.getOrderById = async (req, res) => {
    const { id } = req.params;
    try {
      const result = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);
      if (!result.rows.length) return res.status(404).json({ error: "Order not found" });
      res.status(200).json(result.rows[0]);
    } catch (err) {
      console.error("Failed to get order:", err.message);
      res.status(500).json({ error: "Failed to get order" });
    }
  };
  
  // Delete order
  exports.deleteOrder = async (req, res) => {
    const { id } = req.params;
    try {
      await pool.query("DELETE FROM orders WHERE id = $1", [id]);
      res.status(200).json({ message: "Order deleted" });
    } catch (err) {
      console.error("Failed to delete order:", err.message);
      res.status(500).json({ error: "Failed to delete order" });
    }
  };

// Get all deliveries
exports.getAllDeliveries = async (req, res) => {
    try {
      const result = await pool.query(`
        SELECT d.*, dd.name AS driver_name
        FROM deliveries d
        LEFT JOIN delivery_drivers dd ON d.driver_id = dd.id
        ORDER BY d.created_at DESC
      `);
      res.status(200).json(result.rows);
    } catch (err) {
      console.error("Failed to get deliveries:", err.message);
      res.status(500).json({ error: "Failed to get deliveries" });
    }
  };
  
  // Get delivery by ID
  exports.getDeliveryById = async (req, res) => {
    const { id } = req.params;
    try {
      const result = await pool.query("SELECT * FROM deliveries WHERE id = $1", [id]);
      if (!result.rows.length) return res.status(404).json({ error: "Delivery not found" });
      res.status(200).json(result.rows[0]);
    } catch (err) {
      console.error("Failed to get delivery:", err.message);
      res.status(500).json({ error: "Failed to get delivery" });
    }
  };
  
  
  // Delete delivery
  exports.deleteDelivery = async (req, res) => {
    const { id } = req.params;
    try {
      await pool.query("DELETE FROM deliveries WHERE id = $1", [id]);
      res.status(200).json({ message: "Delivery deleted" });
    } catch (err) {
      console.error("Failed to delete delivery:", err.message);
      res.status(500).json({ error: "Failed to delete delivery" });
    }
  };

  exports.getPlatformAnalytics = async (req, res) => {
    try {
      const queries = await Promise.all([
        pool.query("SELECT COUNT(*) FROM users"),
        pool.query("SELECT COUNT(*) FROM kitchens"),
        pool.query("SELECT COUNT(*) FROM delivery_drivers"),
        pool.query("SELECT COUNT(*) FROM meals"),
        pool.query("SELECT COUNT(*) FROM offers"),
        pool.query("SELECT COUNT(*) FROM menus"),
        pool.query("SELECT COUNT(*) FROM orders"),
        pool.query("SELECT COUNT(*) FROM deliveries"),
        pool.query("SELECT COUNT(*) FROM users WHERE created_at >= NOW() - INTERVAL '7 days'"),
        pool.query("SELECT COUNT(*) FROM orders WHERE created_at >= date_trunc('month', CURRENT_DATE)")
      ]);
  
      const [
        usersCount,
        kitchensCount,
        driversCount,
        mealsCount,
        offersCount,
        menusCount,
        ordersCount,
        deliveriesCount,
        newUsersWeek,
        ordersThisMonth
      ] = queries.map(q => parseInt(q.rows[0].count));
  
      res.status(200).json({
        totalUsers: usersCount,
        totalKitchens: kitchensCount,
        totalDrivers: driversCount,
        totalMeals: mealsCount,
        totalOffers: offersCount,
        totalMenus: menusCount,
        totalOrders: ordersCount,
        totalDeliveries: deliveriesCount,
        newUsersThisWeek: newUsersWeek,
        ordersThisMonth: ordersThisMonth
      });
  
    } catch (err) {
      console.error("Failed to load analytics:", err.message);
      res.status(500).json({ error: "Failed to load analytics" });
    }
  };
  
      
  