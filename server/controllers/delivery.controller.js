const pool = require("../config/db");

// Get all deliveries
exports.getAllDeliveries = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT d.*, 
             dd.name AS driver_name, 
             u.username AS user_name
      FROM deliveries d
      LEFT JOIN delivery_drivers dd ON d.driver_id = dd.id
      LEFT JOIN orders o ON d.order_id = o.id
      LEFT JOIN users u ON o.user_id = u.id
      ORDER BY d.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Get deliveries error:", err.message);
    res.status(500).json({ error: "Failed to get deliveries" });
  }
};

//  Get delivery drivers (needed for assignment screen)
exports.getDrivers = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT id, name FROM delivery_drivers ORDER BY name
    `);
    res.status(200).json({ drivers: result.rows });
  } catch (err) {
    console.error("Get drivers error:", err.message);
    res.status(500).json({ error: "Failed to load drivers" });
  }
};

//  Assign delivery (super admin use)
exports.assignDelivery = async (req, res) => {
  const { order_id, driver_id, address, phone, instructions, city } = req.body;
  try {
    const result = await pool.query(`
      INSERT INTO deliveries (order_id, driver_id, address, phone, instructions, city)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *
    `, [order_id, driver_id, address, phone, instructions, city]);

    res.status(201).json({ message: "Delivery assigned", delivery: result.rows[0] });
  } catch (err) {
    console.error("Assign delivery error:", err.message);
    res.status(500).json({ error: "Failed to assign delivery" });
  }
};

//  Create new delivery (if needed separately)
exports.createDelivery = async (req, res) => {
  const { order_id, driver_id, address, phone, instructions, city } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO deliveries (order_id, driver_id, address, phone, instructions, city)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [order_id, driver_id, address, phone, instructions, city]
    );
    res.status(201).json({ message: "Delivery created", delivery: result.rows[0] });
  } catch (err) {
    console.error("Create delivery error:", err.message);
    res.status(500).json({ error: "Failed to create delivery" });
  }
};

//  Update delivery status
exports.updateDeliveryStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const result = await pool.query(
      `UPDATE deliveries SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );
    res.json({ message: "Status updated", delivery: result.rows[0] });
  } catch (err) {
    console.error("Update status error:", err.message);
    res.status(500).json({ error: "Failed to update delivery status" });
  }
};

// Get delivery details with meals and driver
exports.getDeliveryDetails = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`
      SELECT d.id AS delivery_id, d.address, d.status, d.created_at,
             dd.name AS driver_name,
             m.name AS meal_name, oi.quantity, oi.price
      FROM deliveries d
      LEFT JOIN delivery_drivers dd ON d.driver_id = dd.id
      JOIN order_items oi ON oi.order_id = d.order_id
      JOIN meals m ON oi.meal_id = m.id
      WHERE d.id = $1
    `, [id]);

    if (!result.rows.length) return res.status(404).json({ error: "Delivery not found" });
    res.json(result.rows);
  } catch (err) {
    console.error("Get delivery details error:", err.message);
    res.status(500).json({ error: "Failed to get delivery details" });
  }
};

//  Delete delivery
exports.deleteDelivery = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM deliveries WHERE id = $1", [id]);
    res.json({ message: "Delivery deleted" });
  } catch (err) {
    console.error("Delete delivery error:", err.message);
    res.status(500).json({ error: "Failed to delete delivery" });
  }
};

//  NEW: Get available deliveries by city
exports.getAvailableDeliveriesByDriver = async (req, res) => {
  const { driver_id } = req.query;

  try {
    // 1. Get the driver's city
    const driverRes = await pool.query(`SELECT city FROM delivery_drivers WHERE id = $1`, [driver_id]);
    const driverCity = driverRes.rows[0]?.city?.toLowerCase();

    if (!driverCity) {
      return res.status(404).json({ error: "Driver city not found" });
    }

    // 2. Get all pending deliveries in that city
    const result = await pool.query(`
      SELECT d.*, u.username AS user_name
      FROM deliveries d
      LEFT JOIN orders o ON d.order_id = o.id
      LEFT JOIN users u ON o.user_id = u.id
      WHERE d.status = 'pending' AND LOWER(d.city) = $1
      ORDER BY d.created_at DESC
    `, [driverCity]);

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching deliveries for driver:", err.message);
    res.status(500).json({ error: "Failed to fetch deliveries for driver" });
  }
};


//  NEW: Accept delivery (only if still pending)
exports.acceptDelivery = async (req, res) => {
  const { id } = req.params;         // delivery ID
  const { driver_id } = req.body;    // driver accepting

  try {
    const result = await pool.query(`
      UPDATE deliveries
      SET status = 'accepted', driver_id = $1
      WHERE id = $2 AND status = 'pending'
      RETURNING *
    `, [driver_id, id]);

    if (!result.rowCount) {
      return res.status(400).json({ error: "Delivery already accepted or not found" });
    }

    res.json({ message: "Delivery accepted", delivery: result.rows[0] });
  } catch (err) {
    console.error("Accept delivery error:", err.message);
    res.status(500).json({ error: "Failed to accept delivery" });
  }
};
