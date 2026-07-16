const pool = require("../config/db");

// ✅ GET all kitchens
exports.getAllKitchens = async (req, res) => {
    try {
      const result = await pool.query(`
        SELECT id, kitchen_name AS name, logo_url AS image_url 
        FROM kitchens
        ORDER BY id DESC
      `);
  
      res.status(200).json({ kitchens: result.rows });
    } catch (err) {
      console.error("Error fetching kitchens:", err);
      res.status(500).json({ error: "Failed to load kitchens" });
    }
  };


// ✅ GET dashboard stats for a specific kitchen by ID
exports.getKitchenDashboardStats = async (req, res) => {
  const { id } = req.params;

  try {
    const menus = await pool.query("SELECT COUNT(*) FROM menus WHERE kitchen_id = $1", [id]);
    const meals = await pool.query("SELECT COUNT(*) FROM meals WHERE kitchen_id = $1", [id]);
    const offers = await pool.query("SELECT COUNT(*) FROM offers WHERE kitchen_id = $1", [id]);
    const cartItems = await pool.query(`
      SELECT COUNT(*) FROM cart 
      WHERE meal_id IN (
        SELECT id FROM meals WHERE kitchen_id = $1
      )
    `, [id]);

    res.status(200).json({
      menus: parseInt(menus.rows[0].count, 10),
      meals: parseInt(meals.rows[0].count, 10),
      offers: parseInt(offers.rows[0].count, 10),
      cartItems: parseInt(cartItems.rows[0].count, 10),
    });
  } catch (err) {
    console.error("Error fetching dashboard stats:", err);
    res.status(500).json({ error: "Failed to load dashboard stats" });
  }
};


// ✅ GET kitchen by ID
exports.getKitchenById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `SELECT id, username, email, kitchen_name, owner_name, logo_url, banner_url, location, description
       FROM kitchens WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Kitchen not found" });
    }

    res.status(200).json({ kitchen: result.rows[0] });
  } catch (err) {
    console.error("Error fetching kitchen:", err.message);
    res.status(500).json({ error: "Failed to fetch kitchen" });
  }
};

// ✅ UPDATE kitchen profile
exports.updateKitchen = async (req, res) => {
  const { id } = req.params;
  const {
    username,
    email,
    kitchen_name,
    owner_name,
    location,
    description,
  } = req.body;

  const logo = req.files?.logo?.[0];
  const banner = req.files?.banner?.[0];

  const logo_url = logo ? "/uploads/" + logo.filename : null;
  const banner_url = banner ? "/uploads/" + banner.filename : null;

  try {
    const result = await pool.query(
      `UPDATE kitchens SET
         username = $1,
         email = $2,
         kitchen_name = $3,
         owner_name = $4,
         location = $5,
         description = $6,
         logo_url = COALESCE($7, logo_url),
         banner_url = COALESCE($8, banner_url)
       WHERE id = $9
       RETURNING id, username, email, kitchen_name, owner_name, logo_url, banner_url, location, description`,
      [
        username,
        email,
        kitchen_name,
        owner_name,
        location,
        description,
        logo_url,
        banner_url,
        id,
      ]
    );

    res.status(200).json({
      message: "Kitchen updated successfully",
      kitchen: result.rows[0],
    });
  } catch (err) {
    console.error("Update kitchen error:", err.message);
    res.status(500).json({ error: "Failed to update kitchen" });
  }
};

