const pool = require("../config/db");

//  Create offer
exports.createOffer = async (req, res) => {
  const { title, description, discount, start_date, end_date, kitchen_id } = req.body;
  const file = req.files?.image?.[0];
  const image_url = file ? "/uploads/" + file.filename : null;

  try {
    const result = await pool.query(
      `INSERT INTO offers (title, description, image_url, discount, start_date, end_date, kitchen_id, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
       RETURNING *`,
      [title, description, image_url, discount, start_date, end_date, kitchen_id]
    );
    res.status(201).json({ message: "Offer created", offer: result.rows[0] });
  } catch (err) {
    console.error("Create offer error:", err.message);
    res.status(500).json({ error: "Failed to create offer" });
  }
};

// Get offers by kitchen
exports.getOffersByKitchen = async (req, res) => {
  const { kitchenId } = req.params;

  try {
    const result = await pool.query(
      "SELECT * FROM offers WHERE kitchen_id = $1 ORDER BY created_at DESC",
      [kitchenId]
    );
    res.status(200).json({ offers: result.rows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch offers" });
  }
};

//  Update offer
exports.updateOffer = async (req, res) => {
  const { id } = req.params;
  const { title, description, discount, start_date, end_date } = req.body;
  const file = req.files?.image?.[0];
  const image_url = file ? "/uploads/" + file.filename : null;

  try {
    const result = await pool.query(
      `UPDATE offers SET title = $1, description = $2, image_url = COALESCE($3, image_url),
       discount = $4, start_date = $5, end_date = $6 WHERE id = $7 RETURNING *`,
      [title, description, image_url, discount, start_date, end_date, id]
    );
    res.status(200).json({ message: "Offer updated", offer: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to update offer" });
  }
};

//  Delete offer
exports.deleteOffer = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM offers WHERE id = $1", [id]);
    res.status(200).json({ message: "Offer deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete offer" });
  }
};


// ✅ Get ALL offers (no kitchen filter)
exports.getAllOffers = async (req, res) => {
    try {
      const result = await pool.query(`
        SELECT o.*, k.kitchen_name 
        FROM offers o
        JOIN kitchens k ON o.kitchen_id = k.id
        ORDER BY o.created_at DESC
      `);
      res.status(200).json({ offers: result.rows });
    } catch (err) {
      console.error("Error fetching all offers:", err.message);
      res.status(500).json({ error: "Failed to fetch offers" });
    }
  };
  